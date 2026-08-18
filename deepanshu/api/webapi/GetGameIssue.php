<?php
// GetGameIssue - Returns current issue for Wingo games
// type: 1=1min, 2=3min, 3=5min, 4=30sec

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=utf-8");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

date_default_timezone_set("Asia/Kolkata");

$type = 1;
if (isset($_GET['type'])) {
    $type = intval($_GET['type']);
} elseif (isset($_POST['type'])) {
    $type = intval($_POST['type']);
}

// Also check for gameType parameter
if (isset($_GET['gameType'])) {
    $gameType = intval($_GET['gameType']);
    if ($gameType === 5) $type = 4;
    elseif ($gameType === 1) $type = 1;
    elseif ($gameType === 3) $type = 2;
    elseif ($gameType === 2) $type = 3;
}

// Intervals in minutes
$intervals = [
    1 => 1,    // 1 minute
    2 => 3,    // 3 minutes
    3 => 5,    // 5 minutes
    4 => 0.5   // 30 seconds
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
    1 => 'WinGo 1 Min',
    2 => 'WinGo 3 Min',
    3 => 'WinGo 5 Min',
    4 => 'WinGo 30 Sec'
];

$typeNames = [
    1 => 1,
    2 => 3,
    3 => 5,
    4 => 30
];

$data = [
    'lotteryGameType' => 0,
    'issueNumber' => $issueNumber,
    'startTime' => $startTime->format('Y-m-d H:i:s'),
    'endTime' => $endTime->format('Y-m-d H:i:s'),
    'type' => $typeNames[$type] ?? 1,
    'lotteryName' => $gameNames[$type] ?? 'WinGo 1 Min',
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