<?php
include "../../conn.php";
include "../../functions2.php";

header('Content-Type: application/json; charset=utf-8');
header('Strict-Transport-Security: max-age=31536000');
header('Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept, Authorization');
header('Access-Control-Allow-Credentials: true');

if (isset($_SERVER['HTTP_ORIGIN'])) {
    header('Access-Control-Allow-Origin: '.$_SERVER['HTTP_ORIGIN']);
}
header('vary: Origin');

date_default_timezone_set("Asia/Kolkata");
$now = date("Y-m-d H:i:s");

$res = array(
    'code' => 11,
    'msg' => 'Method not allowed',
    'msgCode' => 12,
    'serviceNowTime' => $now
);

$raw = file_get_contents("php://input");
$post = json_decode($raw, true);

function maskValue($v){
    if(strlen($v) < 10) return $v;
    return substr($v,0,6)."****".substr($v,10);
}

/* ================= METHOD ================= */
if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    http_response_code(405);
    echo json_encode($res);
    exit;
}

/* ================= PARAM CHECK ================= */
if (
    !isset($post['language']) ||
    !isset($post['random']) ||
    !isset($post['signature']) ||
    !isset($post['withdrawid'])
) {
    $res['code']=7;
    $res['msg']='Param is Invalid';
    $res['msgCode']=6;
    echo json_encode($res);
    exit;
}

/* ================= SIGN ================= */
$language   = mysqli_real_escape_string($conn,$post['language']);
$random     = mysqli_real_escape_string($conn,$post['random']);
$withdrawid = intval($post['withdrawid']);
$signature  = $post['signature'];

$signStr = '{"language":'.$language.',"random":"'.$random.'","withdrawid":'.$withdrawid.'}';
$serverSign = strtoupper(md5($signStr));

if ($serverSign != $signature) {
    $res['code']=5;
    $res['msg']='Wrong signature';
    $res['msgCode']=3;
    echo json_encode($res);
    exit;
}

/* ================= JWT ================= */
$auth = isset($_SERVER['HTTP_AUTHORIZATION']) ? $_SERVER['HTTP_AUTHORIZATION'] : '';
$parts = explode(" ",$auth);
$token = isset($parts[1]) ? $parts[1] : '';

$jwt = json_decode(is_jwt_valid($token), true);
if (!$jwt || $jwt['status'] != 'Success') {
    http_response_code(401);
    echo json_encode(array('code'=>4,'msg'=>'No operation permission','msgCode'=>2));
    exit;
}

$uid = intval($jwt['payload']['id']);

/* ================= USER CHECK ================= */
$chk = mysqli_query($conn,"SELECT id FROM shonu_subjects WHERE akshinak='".$token."'");
if (mysqli_num_rows($chk) != 1) {
    http_response_code(401);
    echo json_encode(array('code'=>4,'msg'=>'No operation permission','msgCode'=>2));
    exit;
}

/* ================= BANK LIST ================= */
$data = array();

$typeCond = ($withdrawid == 3) ? "= 'TRC'" : "!= 'TRC'";

$qLast = mysqli_query($conn,"
    SELECT phalanubhavi FROM khate
    WHERE byabaharkarta='".$uid."' AND khatehesaru ".$typeCond."
    ORDER BY shonu DESC LIMIT 1
");

$data['lastBandCarkName'] = (mysqli_num_rows($qLast)>0)
    ? mysqli_fetch_assoc($qLast)['phalanubhavi']
    : null;

$data['withdrawalslist'] = array();
$q = mysqli_query($conn,"
    SELECT shonu,khatehesaru,khatesankhye,kod,duravani
    FROM khate
    WHERE byabaharkarta='".$uid."' AND khatehesaru ".$typeCond."
    ORDER BY shonu DESC
");

$i=0;
while($r=mysqli_fetch_assoc($q)){
    $data['withdrawalslist'][$i] = array(
        'bid'=>$r['shonu'],
        'bankName'=>$r['khatehesaru'],
        'beneficiaryName'=>'',
        'accountNo'=>maskValue($r['khatesankhye']),
        'ifsCode'=>$r['kod'],
        'withType'=>1,
        'mobileNo'=>maskValue($r['duravani']),
        'bankProvince'=>'',
        'bankCity'=>'',
        'bankAddress'=>''
    );
    $i++;
}

/* ================= RULE BASE ================= */
$data['withdrawalsrule'] = array();

$todayQ = mysqli_query($conn,"
    SELECT shonu FROM hintegedukolli
    WHERE balakedara='".$uid."' AND DATE(dinankavannuracisi)=CURDATE()
");
$used = mysqli_num_rows($todayQ);

$data['withdrawalsrule']['withdrawCount'] = $used;
$data['withdrawalsrule']['withdrawRemainingCount'] = (($withdrawid==3)?5:3) - $used;
$data['withdrawalsrule']['startTime'] = '00:00';
$data['withdrawalsrule']['endTime'] = '23:59';
$data['withdrawalsrule']['fee'] = 0;
$data['withdrawalsrule']['minPrice'] = 110;
$data['withdrawalsrule']['maxPrice'] = 50000;

/* ================= BALANCE ================= */
$balQ = mysqli_query($conn,"SELECT motta FROM shonu_kaichila WHERE balakedara='".$uid."'");
$bal = mysqli_fetch_assoc($balQ);
$balance = floatval($bal['motta']);
$data['withdrawalsrule']['amount'] = $balance;

/* ================= FINAL ELIGIBILITY ================= */
$canWithdraw = $balance;
$data['withdrawalsrule']['amountofCode'] = 0;

/* ================= REJECT â†’ RECHARGE RULE ================= */
$rejQ = mysqli_query($conn,"
    SELECT dinankavannuracisi FROM hintegedukolli
    WHERE balakedara='".$uid."' AND sthiti='2'
    ORDER BY shonu DESC LIMIT 1
");

if (mysqli_num_rows($rejQ) > 0) {

    // ðŸ”´ Reject found â†’ ignore BET logic
    $rej = mysqli_fetch_assoc($rejQ);
    $rejTime = $rej['dinankavannuracisi'];

    $rcQ = mysqli_query($conn,"
        SELECT SUM(motta) r FROM thevani
        WHERE balakedara='".$uid."' AND sthiti='1'
        AND dinankavannuracisi > '".$rejTime."'
    ");
    $rc = mysqli_fetch_assoc($rcQ);
    $afterRc = floatval($rc['r']);

    if ($afterRc < 0) {
        $needRecharge = 0 - $afterRc;

        $data['withdrawalsrule']['amountofCode'] = $needRecharge;
        $data['withdrawalsrule']['minPrice'] = 0;
        $canWithdraw = 0;

        // âœ… CLEAR MESSAGE (BET word removed)
        $res['msg'] = 'You need to recharge â‚¹'.$needRecharge.' to be able to withdraw';
    }

} else {

    /* ================= NORMAL BET RULE ================= */
    $dep = mysqli_fetch_assoc(mysqli_query($conn,"
        SELECT SUM(motta) s FROM thevani
        WHERE balakedara='".$uid."' AND sthiti='1'
    "));
    $bet = mysqli_fetch_assoc(mysqli_query($conn,"
        SELECT SUM(ketebida) t FROM bajikattuttate
        WHERE byabaharkarta='".$uid."'
    "));

    if (floatval($dep['s']) > floatval($bet['t'])) {
        $data['withdrawalsrule']['amountofCode'] =
            floatval($dep['s']) - floatval($bet['t']);
        $canWithdraw = 0;
    }
}

/* ================= FINAL RESPONSE ================= */
$data['withdrawalsrule']['canWithdrawAmount'] = $canWithdraw;
$data['withdrawalsrule']['c2cUnitAmount'] = 0;
$data['withdrawalsrule']['uRate'] = 93;
$data['withdrawalsrule']['uGold'] = 0;

$res['code'] = 0;
if (!isset($res['msg'])) $res['msg'] = 'Succeed';
$res['msgCode'] = 0;
$res['data'] = $data;

echo json_encode($res);
exit;