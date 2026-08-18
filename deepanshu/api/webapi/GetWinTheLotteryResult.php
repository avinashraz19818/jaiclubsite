<?php
// GetWinTheLotteryResult - Period khatam hone ke baad win/loss check + settlement.
//
// Frontend jaisa hi site ka period khatam hota hai, ye call hota hai:
//   POST JSON {"issueNumber": ["20260818100010345"]}
//
// Kaam:
//   1. Us issue ka REAL result draw server se laana (1 period piche wale rule se)
//   2. User ki us issue ki 'perte' (pending) bets settle karna -
//      jeetne par winning amount wallet me add + bet ka status win/loss update
//   3. Frontend ko response dena jisse "Congratulations" tip dikhe
//
// Multipliers (2% service charge ke baad wali rakam par):
//   green/red = x2 | 0/5 aane par matching color = x1.5
//   violet = x4.5  | number = x9 | big/small = x2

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
$empty = ['code' => 0, 'msg' => 'Succeed', 'msgCode' => 0, 'data' => [], 'serviceNowTime' => $shnunc];

// ---- issueNumber list ----
$issues = [];
$rawBody = file_get_contents('php://input');
$jsonBody = json_decode($rawBody, true);
if (is_array($jsonBody) && isset($jsonBody['issueNumber'])) {
    $issues = is_array($jsonBody['issueNumber']) ? $jsonBody['issueNumber'] : [$jsonBody['issueNumber']];
} elseif (isset($_GET['issueNumber'])) {
    $issues = explode(',', $_GET['issueNumber']);
} elseif (isset($_POST['issueNumber'])) {
    $issues = explode(',', $_POST['issueNumber']);
}
$issues = array_values(array_filter(array_map('strval', $issues)));
if (count($issues) === 0 || !function_exists('wingo_settle_issue')) {
    echo json_encode($empty);
    exit();
}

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

$out = [];

foreach ($issues as $issue) {
    if (strlen($issue) < 14) continue;
    $typeId = wingo_typeid_from_slot(substr($issue, 12, 1));
    if (!$typeId) continue;
    $cfg = wingo_cfg($typeId);
    if (!$cfg) continue;
    list($table, $interval, $slot, $file, $typeName) = $cfg;

    // Result yahan aata hai (sabse naye $PERIOD_LAG results hidden rule ke saath)
    $hist = wingo_published_results($file, $PERIOD_LAG);
    if (!isset($hist[$issue])) continue;
    $num = intval($hist[$issue]);

    if (!function_exists('wingo_ensure_table')) continue;
    wingo_ensure_table($conn, $table);
    wingo_ensure_win_column($conn, $table);

    $st = wingo_settle_issue($conn, $table, $uid, $issue, $num);
    if ($st['hadBets']) {
        $out[] = [
            'issueNumber' => $issue,
            'typeName'    => $typeName,
            'number'      => strval($num),
            'winAmount'   => $st['winAmount'],
            'state'       => 1,
        ];
    }
}

echo json_encode([
    'code' => 0,
    'msg' => 'Succeed',
    'msgCode' => 0,
    'data' => $out,
    'serviceNowTime' => $shnunc,
]);
?>
