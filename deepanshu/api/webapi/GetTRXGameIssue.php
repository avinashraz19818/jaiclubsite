<?php
// GetTRXGameIssue - Returns current TRX issue
// type: 13=1min, 14=3min, 15=5min, 16=10min

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=utf-8");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

date_default_timezone_set("Asia/Kolkata");

$type = 13;
if (isset($_GET['type'])) {
    $type = intval($_GET['type']);
} elseif (isset($_POST['type'])) {
    $type = intval($_POST['type']);
}

// Map to intervals
$intervals = [
    13 => 1,    // 1 minute
    14 => 3,    // 3 minutes
    15 => 5,    // 5 minutes
    16 => 10    // 10 minutes
];

$intervalMinutes = $intervals[$type] ?? 1;

$now = new DateTime('now', new DateTimeZone('Asia/Kolkata'));
$today = $now->format('Ymd');

$startOfDay = new DateTime($today . ' 00:00:00', new DateTimeZone('Asia/Kolkata'));
$secondsSinceMidnight = $now->getTimestamp() - $startOfDay->getTimestamp();
$intervalSeconds = $intervalMinutes * 60;
$issueIndex = floor($secondsSinceMidnight / $intervalSeconds) + 1;

$issueNumber = $today . sprintf("%02d", $type) . sprintf("%04d", $issueIndex);

$issueStartSeconds = ($issueIndex - 1) * $intervalSeconds;
$issueEndSeconds = $issueIndex * $intervalSeconds;

$startTime = clone $startOfDay;
$startTime->add(new DateInterval("PT{$issueStartSeconds}S"));

$endTime = clone $startOfDay;
$endTime->add(new DateInterval("PT{$issueEndSeconds}S"));

$remainingSeconds = max(0, $endTime->getTimestamp() - $now->getTimestamp());

$gameNames = [
    13 => 'TRX WinGo 1 Min',
    14 => 'TRX WinGo 3 Min',
    15 => 'TRX WinGo 5 Min',
    16 => 'TRX WinGo 10 Min'
];

$typeNames = [
    13 => 1,
    14 => 3,
    15 => 5,
    16 => 10
];

$data = [
    'lotteryGameType' => 0,
    'issueNumber' => $issueNumber,
    'startTime' => $startTime->format('Y-m-d H:i:s'),
    'endTime' => $endTime->format('Y-m-d H:i:s'),
    'type' => $typeNames[$type] ?? 1,
    'lotteryName' => $gameNames[$type] ?? 'TRX WinGo 1 Min',
    'issue' => 5,
    'gameType' => $type,
    'remark' => 'BIG,SMALL,COLOR',
    'gameResult' => 'L',
    'intervalM' => $intervalMinutes,
    'scope' => '10|50|100|500|1000',
    'betMultiple' => '1|2|5|10|20|50|100',
    'playRate' => null,
    'bettingGameType' => 4,
    'remainingSeconds' => $remainingSeconds,
    'serverTime' => $now->format('Y-m-d H:i:s')
];

echo json_encode([
    'code' => 0,
    'msg' => 'Succeed',
    'msgCode' => 0,
    'data' => [
        'list' => [$data],
        'lotteryGameType' => [],
        'serviceTime' => $now->getTimestamp() * 1000,
        'amount' => null,
        'isLogin' => 0,
        'isDaman' => 0
    ]
]);
?>