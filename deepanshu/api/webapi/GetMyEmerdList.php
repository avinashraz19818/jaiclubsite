<?php
// GetMyEmerdList - Logged-in user ki WinGo bet history ("My history" tab).
//
// Frontend POSTs JSON: {"typeId": 1, "pageNo": 1, "pageSize": 10, ...}
//
// Row ka format bilkul frontend component (MayrecordList) ke hisaab se hai:
//   selectType    - icon text: "6" / "Big" / "Small" / "Red" / "Green" / "Violet"
//   issueNumber   - period number
//   addTime       - bet ka time
//   state         - 1 = Succeed (+paisa), 0 = Failed (-paisa), 2 = pending (--/--)
//   profitAmount  - jeet pe winning amount, haar pe lagaya hua paisa
//   number        - us period ka result number (result aane ke baad)
//   orderNumber, amount, betCount, realAmount, fee - Detail section ke liye
//
// Result aa chuki pending bets yahin par settle ho jati hain (wingo_common.php).

include "../../conn.php";
include "../../functions2.php";
if (file_exists(__DIR__ . "/wingo_common.php")) include_once __DIR__ . "/wingo_common.php";

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept, Authorization, AR-REAL-IP');
header('Access-Control-Allow-Credentials: true');
$origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '*';
header('Access-Control-Allow-Origin: ' . $origin);
header('vary: Origin');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

date_default_timezone_set("Asia/Kolkata");

// ===================== SETTINGS =====================
$PERIOD_LAG = 1; // GetGameIssue.php ke barabar
// ====================================================

$shnunc = date("Y-m-d H:i:s");
$emptyPayload = ['code' => 0, 'msg' => 'Succeed', 'msgCode' => 0,
    'data' => ['list' => [], 'pageNo' => 1, 'pageSize' => 10, 'totalPage' => 0, 'totalCount' => 0],
    'serviceNowTime' => $shnunc];

// ---- Params (JSON body + fallbacks) ----
$typeId = 1; $pageNo = 1; $pageSize = 10;
$rawBody = file_get_contents('php://input');
$jsonBody = json_decode($rawBody, true);
if (is_array($jsonBody)) {
    if (isset($jsonBody['typeId']))   $typeId = intval($jsonBody['typeId']);
    elseif (isset($jsonBody['type'])) $typeId = intval($jsonBody['type']);
    if (isset($jsonBody['pageNo']) && intval($jsonBody['pageNo']) > 0)     $pageNo = intval($jsonBody['pageNo']);
    if (isset($jsonBody['pageSize']) && intval($jsonBody['pageSize']) > 0) $pageSize = intval($jsonBody['pageSize']);
}
if (isset($_GET['typeId'])) $typeId = intval($_GET['typeId']);

$cfg = function_exists('wingo_cfg') ? wingo_cfg($typeId) : null;
if (!$cfg) { $cfg = ['bajikattuttate', 60, 1, 'WinGo_1M', 'WinGo 1 Min']; $typeId = 1; }
list($table, $interval, $slot, $file, $typeName) = $cfg;

// ---- JWT ----
$authHeader = '';
if (isset($_SERVER['HTTP_AUTHORIZATION'])) $authHeader = $_SERVER['HTTP_AUTHORIZATION'];
elseif (isset($_SERVER['REDIRECT_HTTP_AUTHORIZATION'])) $authHeader = $_SERVER['REDIRECT_HTTP_AUTHORIZATION'];
$bearer = explode(" ", $authHeader);
$author = isset($bearer[1]) ? $bearer[1] : '';
$data_auth = json_decode(is_jwt_valid($author), 1);
if (!is_array($data_auth) || ($data_auth['status'] ?? '') !== 'Success') {
    echo json_encode(['code' => 4, 'msg' => 'Login expired, please login again', 'msgCode' => 401, 'serviceNowTime' => $shnunc]);
    exit();
}
$uid = intval($data_auth['payload']['id']);

// ---- Table ensure ----
if (function_exists('wingo_ensure_table')) wingo_ensure_table($conn, $table);
if (function_exists('wingo_ensure_win_column')) wingo_ensure_win_column($conn, $table);

$list = [];
$total = 0;

try {
    $uidEsc = intval($uid);
    $cnt = $conn->query("SELECT COUNT(*) AS c FROM `" . $table . "` WHERE byabaharkarta = " . $uidEsc);
    if ($cnt) { $r = mysqli_fetch_assoc($cnt); $total = intval($r['c']); }

    $published = function_exists('wingo_published_results') ? wingo_published_results($file, $PERIOD_LAG) : [];

    $offset = ($pageNo - 1) * $pageSize;
    $q = $conn->query("SELECT * FROM `" . $table . "` WHERE byabaharkarta = " . $uidEsc . " ORDER BY atadaaidi DESC LIMIT " . $offset . "," . intval($pageSize));
    if ($q) {
        while ($row = mysqli_fetch_assoc($q)) {
            $issue = strval($row['kalaparichaya']);
            $status = $row['phalaphala'];            // perte / win / loss
            $number = null;
            $winAmt = 0.0;

            // Result publish ho chuka hai?
            if (isset($published[$issue])) {
                $number = strval($published[$issue]);
                if ($status === 'perte' && function_exists('wingo_settle_issue')) {
                    // Abhi tak settle nahi hui -> yahin settle karo (jeet to wallet me credit)
                    $st = wingo_settle_issue($conn, $table, $uidEsc, $issue, intval($published[$issue]));
                    $winAmt = floatval($st['winAmount']);
                    // status fresh nikalo
                    try {
                        $rq = $conn->query("SELECT phalaphala FROM `" . $table . "` WHERE atadaaidi = " . intval($row['atadaaidi']) . " LIMIT 1");
                        if ($rq) { $rr = mysqli_fetch_assoc($rq); $status = $rr['phalaphala']; }
                    } catch (\Throwable $e) { /* chhodo */ }
                } elseif ($status === 'win') {
                    // Pehle se settle hai - winning amount table se ya dobara compute se
                    if (isset($row['win']) && floatval($row['win']) > 0) {
                        $winAmt = floatval($row['win']);
                    } else {
                        $multi = function_exists('wingo_win_multiplier') ? wingo_win_multiplier($row['prakar'], $row['ojana'], intval($published[$issue])) : 0;
                        $winAmt = round(floatval($row['sesabida']) * $multi, 2);
                    }
                }
            }

            $totalAmt = floatval($row['ketebida']);
            if ($status === 'win') {        $state = 1; $profit = $winAmt; }
            elseif ($status === 'loss') {   $state = 0; $profit = $totalAmt; }
            else {                          $state = 2; $profit = 0; }       // perte = pending

            $sel = function_exists('wingo_select_label') ? wingo_select_label($row['prakar'], $row['ojana']) : strval($row['ojana']);

            $list[] = [
                'orderNumber'  => 'WG' . str_pad($row['atadaaidi'], 10, '0', STR_PAD_LEFT),
                'issueNumber'  => $issue,
                'typeId'       => $typeId,
                'typeName'     => $typeName,
                'gameType'     => intval($row['prakar']),
                'selectType'   => $sel,
                'amount'       => floatval($row['menge']),
                'betCount'     => intval($row['wettanzahl']),
                'totalAmount'  => $totalAmt,
                'realAmount'   => floatval($row['sesabida']),
                'fee'          => round($totalAmt - floatval($row['sesabida']), 2),
                'state'        => $state,
                'profitAmount' => $profit,
                'number'       => $number,
                'addTime'      => $row['tiarikala'],
                'createTime'   => $row['tiarikala'],
            ];
        }
    }
} catch (\Throwable $e) {
    error_log("GetMyEmerdList: " . $e->getMessage());
    // Error ke baad bhi page toot nahi chahiye - jo bana hai wahi bhej do
}

$totalPage = $total > 0 ? (int)ceil($total / $pageSize) : 0;

echo json_encode([
    'code' => 0,
    'msg' => 'Succeed',
    'msgCode' => 0,
    'data' => [
        'list' => $list,
        'pageNo' => $pageNo,
        'pageSize' => $pageSize,
        'totalPage' => $totalPage,
        'totalCount' => $total,
    ],
    'serviceNowTime' => $shnunc,
]);
?>
