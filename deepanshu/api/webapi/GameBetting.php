<?php
// GameBetting - WinGo bet place karne ka endpoint (FIXED VERSION)
//
// Frontend se aane wala payload (WinGo page ka bet table yehi bhejta hai):
//   {
//     "typeId": 1,              // 30 = 30sec | 1 = 1min | 2 = 3min | 3 = 5min
//     "issuenumber": "20260818100010327",
//     "amount": 10,             // per-selection amount
//     "betCount": 1,            // quantity / multiple
//     "gameType": 0,            // 0 = color | 1 = number | 2 = big/small
//     "selectType": 11,         // color: 10=red 11=green 12=violet
//                               // number: 0-9
//                               // big/small: 13=big 14=small
//     "language":0, "random":"...", "signature":"...", "timestamp":...   // app auto-adds
//   }
//
// PURANI (tooti hui) file "gameCode / betContent / betMultiple" maangti thi,
// jo frontend bhejta hi nahi - isliye har bet pe "Invalid parameter" aata tha.
//
// Bet ka flow: JWT check -> issue abhi chal raha hai (1 period piche wale
// hisaab se) -> balance check -> bet insert -> balance minus -> commission/vip.

include "../../conn.php";
include "../../functions2.php";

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
$PERIOD_LAG = 1; // GetGameIssue.php ke $PERIOD_LAG ke barabar rakho
// ====================================================

$shnunc = date("Y-m-d H:i:s");
$res = [
    'code' => 11,
    'msg' => 'Method not allowed',
    'msgCode' => 12,
    'serviceNowTime' => $shnunc,
];

if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    echo json_encode($res);
    exit();
}

$shonubody = file_get_contents("php://input");
$shonupost = json_decode($shonubody, true);
if (!is_array($shonupost)) $shonupost = $_POST;

// ---------- Required fields ----------
$required = ['typeId', 'issuenumber', 'amount', 'betCount', 'gameType', 'selectType'];
foreach ($required as $f) {
    if (!isset($shonupost[$f]) || $shonupost[$f] === '') {
        echo json_encode([
            'code' => 7,
            'msg' => 'Invalid parameter: missing ' . $f,
            'msgCode' => 6,
            'serviceNowTime' => $shnunc,
        ]);
        exit();
    }
}

$typeId      = intval($shonupost['typeId']);
$issuenumber = htmlspecialchars(mysqli_real_escape_string($conn, $shonupost['issuenumber']));
$amount      = floatval($shonupost['amount']);
$betCount    = intval($shonupost['betCount']);
$gameType    = intval($shonupost['gameType']);
$selectType  = intval($shonupost['selectType']);

// ---------- typeId => bet table (shonu schema) ----------
$BET_TABLES = [
    30 => 'bajikattuttate_30',
    1  => 'bajikattuttate',
    2  => 'bajikattuttate_drei',
    3  => 'bajikattuttate_funf',
];
// typeId => [interval seconds, issue slot digit]
$GAME_CFG = [
    30 => [30,  5],
    1  => [60,  1],
    2  => [180, 2],
    3  => [300, 3],
];

if (!isset($BET_TABLES[$typeId])) {
    echo json_encode(['code' => 7, 'msg' => 'Invalid parameter: typeId', 'msgCode' => 6, 'serviceNowTime' => $shnunc]);
    exit();
}
$mothermary = $BET_TABLES[$typeId];
list($intervalSeconds, $slot) = $GAME_CFG[$typeId];

// ---------- gameType / selectType validation ----------
$valid = false;
if ($gameType === 0 && in_array($selectType, [10, 11, 12])) $valid = true;      // color
if ($gameType === 1 && $selectType >= 0 && $selectType <= 9) $valid = true;      // number
if ($gameType === 2 && in_array($selectType, [13, 14]))      $valid = true;      // big / small
if (!$valid) {
    echo json_encode(['code' => 7, 'msg' => 'Invalid parameter: selectType', 'msgCode' => 6, 'serviceNowTime' => $shnunc]);
    exit();
}
if ($amount < 1 || $betCount < 1) {
    echo json_encode(['code' => 7, 'msg' => 'Invalid parameter: amount', 'msgCode' => 6, 'serviceNowTime' => $shnunc]);
    exit();
}

// ---------- JWT (login) check ----------
$authHeader = '';
if (isset($_SERVER['HTTP_AUTHORIZATION'])) $authHeader = $_SERVER['HTTP_AUTHORIZATION'];
elseif (isset($_SERVER['REDIRECT_HTTP_AUTHORIZATION'])) $authHeader = $_SERVER['REDIRECT_HTTP_AUTHORIZATION'];
elseif (function_exists('apache_request_headers')) {
    $h = apache_request_headers();
    if (isset($h['Authorization'])) $authHeader = $h['Authorization'];
    elseif (isset($h['authorization'])) $authHeader = $h['authorization'];
}
$bearer = explode(" ", $authHeader);
$author = isset($bearer[1]) ? $bearer[1] : '';

$is_jwt_valid = is_jwt_valid($author);
$data_auth = json_decode($is_jwt_valid, 1);

if (!is_array($data_auth) || ($data_auth['status'] ?? '') !== 'Success') {
    echo json_encode(['code' => 4, 'msg' => 'Login expired, please login again', 'msgCode' => 401, 'serviceNowTime' => $shnunc]);
    exit();
}

try {
    $chk = $conn->query("SELECT id FROM shonu_subjects WHERE akshinak = '" . mysqli_real_escape_string($conn, $author) . "' LIMIT 1");
} catch (\Throwable $e) {
    $chk = false;
}
if (!$chk || mysqli_num_rows($chk) != 1) {
    echo json_encode(['code' => 4, 'msg' => 'Login expired, please login again', 'msgCode' => 401, 'serviceNowTime' => $shnunc]);
    exit();
}
$byabaharkarta = intval($data_auth['payload']['id']);

// ---------- Issue check: bet sirf abhi chal rahe (displayed) period pe ----------
// Displayed period = real (draw clock) period - PERIOD_LAG  (GetGameIssue.php jaisa)
$utcNow = new DateTime('now', new DateTimeZone('UTC'));
$utcMidnight = clone $utcNow;
$utcMidnight->setTime(0, 0, 0);
$secs = $utcNow->getTimestamp() - $utcMidnight->getTimestamp();
$realIndex = intdiv($secs, $intervalSeconds) + 1;
$displayIndex = $realIndex - $PERIOD_LAG;
if ($displayIndex < 1) $displayIndex = 1;
$displayStartTs = $utcMidnight->getTimestamp() + ($displayIndex - 1) * $intervalSeconds;
$displayStart = new DateTime('@' . $displayStartTs);
$displayStart->setTimezone(new DateTimeZone('Asia/Kolkata'));
$currentIssue = $displayStart->format('Ymd') . '1000' . $slot . str_pad($displayIndex, 4, '0', STR_PAD_LEFT);

if ($issuenumber !== $currentIssue) {
    echo json_encode(['code' => 444, 'msg' => 'The current period is settled, please bet on the next period', 'msgCode' => 404, 'serviceNowTime' => $shnunc]);
    exit();
}

// ---------- Table ensure (agar na ho to bana do, 'win' column samet) ----------
if (file_exists(__DIR__ . "/wingo_common.php")) {
    include_once __DIR__ . "/wingo_common.php";
    wingo_ensure_table($conn, $mothermary);
    wingo_ensure_win_column($conn, $mothermary);
} else {
    @$conn->query("CREATE TABLE IF NOT EXISTS `" . $mothermary . "` (
      `atadaaidi` INT(11) NOT NULL AUTO_INCREMENT,
      `byabaharkarta` INT(11) NOT NULL,
      `kalaparichaya` VARCHAR(50) NOT NULL,
      `prakar` VARCHAR(50) NOT NULL,
      `ojana` VARCHAR(255) NOT NULL,
      `menge` DOUBLE NOT NULL DEFAULT 0,
      `wettanzahl` INT(11) NOT NULL DEFAULT 1,
      `ketebida` DOUBLE NOT NULL DEFAULT 0,
      `phalaphala` VARCHAR(50) NOT NULL DEFAULT 'perte',
      `sesabida` DOUBLE NOT NULL DEFAULT 0,
      `tiarikala` DATETIME NOT NULL,
      PRIMARY KEY (`atadaaidi`),
      KEY `byabaharkarta` (`byabaharkarta`),
      KEY `kalaparichaya` (`kalaparichaya`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
}

// ---------- Balance check ----------
$totalamount = $amount * $betCount;
$sesabida = sprintf("%.2f", $totalamount * 0.98); // 2% service charge

$shonubalance = 0;
try {
    $balres = $conn->query("SELECT motta FROM shonu_kaichila WHERE balakedara = " . $byabaharkarta . " LIMIT 1");
    $balarr = $balres ? mysqli_fetch_array($balres) : null;
    $shonubalance = $balarr ? floatval($balarr['motta']) : 0;
} catch (\Throwable $e) {
    echo json_encode(['code' => 1, 'msg' => 'Wallet not found', 'msgCode' => 1, 'serviceNowTime' => $shnunc]);
    exit();
}

if ($shonubalance < $totalamount) {
    echo json_encode(['code' => 1, 'msg' => 'Balance is not enough', 'msgCode' => 142, 'serviceNowTime' => $shnunc]);
    exit();
}

// ---------- Bet insert + balance minus (har query guarded - 500 nahi aayega) ----------
try {
    $ins = $conn->query("INSERT INTO `" . $mothermary . "`
        (`byabaharkarta`,`kalaparichaya`,`prakar`,`ojana`,`menge`,`wettanzahl`,`ketebida`,`phalaphala`,`sesabida`,`tiarikala`)
        VALUES
        ('" . $byabaharkarta . "','" . $issuenumber . "','" . $gameType . "','" . $selectType . "','" . $amount . "','" . $betCount . "','" . $totalamount . "','perte','" . $sesabida . "','" . $shnunc . "')");
} catch (\Throwable $e) {
    error_log("GameBetting insert: " . $e->getMessage());
    echo json_encode(['code' => 1, 'msg' => 'Bet failed, please try again', 'msgCode' => 1, 'serviceNowTime' => $shnunc]);
    exit();
}

if (!$ins) {
    echo json_encode(['code' => 1, 'msg' => 'Bet failed, please try again', 'msgCode' => 1, 'serviceNowTime' => $shnunc]);
    exit();
}

$mottanutan = $shonubalance - $totalamount;
try {
    $conn->query("UPDATE shonu_kaichila SET motta = '" . $mottanutan . "' WHERE balakedara = '" . $byabaharkarta . "'");
} catch (\Throwable $e) {
    error_log("GameBetting balance update: " . $e->getMessage());
}

// Referral commission + VIP xp (ye files K3GameBetting bhi use karti hain).
// Inme koi bhi error aaye (jaise vip table database me na ho) to bhi bet
// FAIL nahi honi chahiye - bet to pehle hi save + balance kat chuki hoti hai.
try { if (file_exists(__DIR__ . "/commission.php")) include __DIR__ . "/commission.php"; } catch (\Throwable $e) { error_log("commission.php: " . $e->getMessage()); }
try { if (file_exists(__DIR__ . "/vip.php")) include __DIR__ . "/vip.php"; } catch (\Throwable $e) { error_log("vip.php: " . $e->getMessage()); }

echo json_encode([
    'code' => 0,
    'msg' => 'Succeed',
    'msgCode' => 0,
    'data' => null,
    'serviceNowTime' => $shnunc,
]);
?>
