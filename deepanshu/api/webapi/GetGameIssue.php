<?php
// GetGameIssue - Returns the current open issue for Wingo games.
//
// The app (AllLotteryGames -> WinGo page) POSTs a JSON body: {"typeId": 30, ...}
//   typeId: 30 = 30 seconds | 1 = 1 min | 2 = 3 min | 3 = 5 min
//
// PERIOD LAG (1 period piche chalne ka logic):
//   The site runs $PERIOD_LAG periods BEHIND the real draw clock.
//   Example (1min game, PERIOD_LAG = 1): when the real period 981 is running,
//   the site shows period 980 with a fresh full timer, and results shown in the
//   history stay at 979 (see GetEmerdList.php which drops the newest real result).
//
//   IMPORTANT detail: the page computes its countdown from (serviceTime - startTime),
//   so startTime/endTime below are kept as the REAL current window - only the
//   displayed issueNumber is shifted back by $PERIOD_LAG. If the times were
//   shifted too, the countdown would freeze at 00:00.
//
// The page reads a FLAT data object:
//   data.issueNumber  (string, shown as the current period)
//   data.startTime    (string "Y-m-d H:i:s" - .replace() is called on it)
//   data.serviceTime  (string "Y-m-d H:i:s" - .replace() is called on it)

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=utf-8");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

date_default_timezone_set("Asia/Kolkata");

// ===================== SETTINGS =====================
$PERIOD_LAG = 1; // site kitne periods piche chalegi (0 = real time, 1 = 1 period piche)
// ====================================================

// ---- Read typeId from JSON body first (the app sends application/json) ----
$typeId = null;
$rawBody = file_get_contents('php://input');
if ($rawBody) {
    $jsonBody = json_decode($rawBody, true);
    if (is_array($jsonBody)) {
        if (isset($jsonBody['typeId']))       $typeId = intval($jsonBody['typeId']);
        elseif (isset($jsonBody['type']))     $typeId = intval($jsonBody['type']);
        elseif (isset($jsonBody['gameType'])) $typeId = intval($jsonBody['gameType']);
    }
}
// ---- Legacy fallbacks: query string / form posts ----
if ($typeId === null) {
    if (isset($_GET['typeId']))       $typeId = intval($_GET['typeId']);
    elseif (isset($_GET['type']))     $typeId = intval($_GET['type']);
    elseif (isset($_POST['typeId']))  $typeId = intval($_POST['typeId']);
    elseif (isset($_POST['type']))    $typeId = intval($_POST['type']);
    elseif (isset($_POST['gameType']))$typeId = intval($_POST['gameType']);
}
if (!$typeId) $typeId = 1;

// ---- Game config: typeId => [interval seconds, issue slot digit, label] ----
$games = [
    30 => [30,   5, 'WinGo 30 Sec'],
    1  => [60,   1, 'WinGo 1 Min'],
    2  => [180,  2, 'WinGo 3 Min'],
    3  => [300,  3, 'WinGo 5 Min'],
];
if (!isset($games[$typeId])) $typeId = 1;

list($intervalSeconds, $slot, $gameName) = $games[$typeId];
$intervalMinutes = $intervalSeconds / 60;

// ---- Issue numbering: periods are counted from 05:30 IST (UTC midnight),
// ---- same convention the draw/result server uses (1000x series). ----
$utcNow = new DateTime('now', new DateTimeZone('UTC'));
$utcMidnight = clone $utcNow;
$utcMidnight->setTime(0, 0, 0);

$secondsSinceEpochStart = $utcNow->getTimestamp() - $utcMidnight->getTimestamp();

// Real (draw clock) period index that is running right now
$realIndex = intdiv($secondsSinceEpochStart, $intervalSeconds) + 1;

// Displayed period = real period shifted back by PERIOD_LAG
$displayIndex = $realIndex - $PERIOD_LAG;
if ($displayIndex < 1) $displayIndex = 1; // safety just after 05:30 IST

// Timer window stays the REAL current window (so the countdown runs full length)
$windowStartTs = $utcMidnight->getTimestamp() + ($realIndex - 1) * $intervalSeconds;
$windowEndTs   = $windowStartTs + $intervalSeconds;

// Displayed period's own start, only used for the issue number / its date
$displayStartTs = $utcMidnight->getTimestamp() + ($displayIndex - 1) * $intervalSeconds;

$windowStart = new DateTime('@' . $windowStartTs);
$windowStart->setTimezone(new DateTimeZone('Asia/Kolkata'));
$windowEnd = new DateTime('@' . $windowEndTs);
$windowEnd->setTimezone(new DateTimeZone('Asia/Kolkata'));
$displayStart = new DateTime('@' . $displayStartTs);
$displayStart->setTimezone(new DateTimeZone('Asia/Kolkata'));

$remainingSeconds = max(0, $windowEndTs - time());

$issueNumber = $displayStart->format('Ymd') . '1000' . $slot . str_pad($displayIndex, 4, '0', STR_PAD_LEFT);

$data = [
    'type'             => $typeId,
    'typeId'           => $typeId,
    'issueNumber'      => $issueNumber,
    'startTime'        => $windowStart->format('Y-m-d H:i:s'), // real window: countdown yahi se chalta hai
    'endTime'          => $windowEnd->format('Y-m-d H:i:s'),
    'serviceTime'      => date('Y-m-d H:i:s'),
    'remainingSeconds' => $remainingSeconds,
    'intervalM'        => $intervalMinutes,
    'state'            => 1,
    'lotteryName'      => $gameName,
];

echo json_encode([
    'code'           => 0,
    'msg'            => 'Succeed',
    'msgCode'        => 0,
    'data'           => $data,
    'serviceNowTime' => date('Y-m-d H:i:s'),
]);
?>
