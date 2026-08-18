<?php
// GetEmerdList / GetNoaverageEmerdList - Returns result history for Wingo games.
//
// The app POSTs a JSON body: {"typeId": 30, "pageNo": 1, "pageSize": 10, ...}
//   typeId: 30 = 30 seconds | 1 = 1 min | 2 = 3 min | 3 = 5 min
//
// PERIOD LAG (1 period piche):
//   The site shows the period (real - 1) as the open one (see GetGameIssue.php).
//   So the newest $PERIOD_LAG real results are kept HIDDEN from this list -
//   without this the result of the period currently open on the site would
//   already be visible to players.
//   Must match $PERIOD_LAG in GetGameIssue.php / GameBetting.php.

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
$PERIOD_LAG = 1; // GetGameIssue.php ke $PERIOD_LAG ke barabar rakho
// ====================================================

// ---- Read params from JSON body first (app sends application/json) ----
$typeId = null; $pageNo = 1; $pageSize = 10;
$rawBody = file_get_contents('php://input');
if ($rawBody) {
    $jsonBody = json_decode($rawBody, true);
    if (is_array($jsonBody)) {
        if (isset($jsonBody['typeId']))   $typeId = intval($jsonBody['typeId']);
        elseif (isset($jsonBody['type'])) $typeId = intval($jsonBody['type']);
        if (isset($jsonBody['pageNo']) && intval($jsonBody['pageNo']) > 0)     $pageNo = intval($jsonBody['pageNo']);
        if (isset($jsonBody['pageSize']) && intval($jsonBody['pageSize']) > 0) $pageSize = intval($jsonBody['pageSize']);
    }
}
// ---- Legacy fallbacks ----
if ($typeId === null) {
    if (isset($_GET['typeId']))      $typeId = intval($_GET['typeId']);
    elseif (isset($_GET['type']))    $typeId = intval($_GET['type']);
    elseif (isset($_POST['typeId'])) $typeId = intval($_POST['typeId']);
    elseif (isset($_POST['type']))   $typeId = intval($_POST['type']);
}
if (!$typeId) $typeId = 1;

// ---- typeId => draw-server history file ----
$FILES = [
    30 => "WinGo_30S",
    1  => "WinGo_1M",
    2  => "WinGo_3M",
    3  => "WinGo_5M",
];
if (!isset($FILES[$typeId])) $typeId = 1;

$BASE_URL = "https://draw.ar-lottery06.com/WinGo";
$url = $BASE_URL . "/" . $FILES[$typeId] . "/GetHistoryIssuePage.json?ts=" . time();

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
curl_setopt($ch, CURLOPT_USERAGENT, 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36');
curl_setopt($ch, CURLOPT_TIMEOUT, 10);
$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

$all = [];
if ($httpCode == 200 && $response) {
    $json = json_decode($response, true);
    if (isset($json['data']['list']) && is_array($json['data']['list'])) {
        // Newest $PERIOD_LAG results hide karo (1 period piche chalne ke liye)
        $list = array_slice($json['data']['list'], $PERIOD_LAG);
        foreach ($list as $item) {
            $num = $item['number'] ?? 0;
            $all[] = [
                'issueNumber' => strval($item['issueNumber'] ?? ''),
                'number'      => strval($num),
                'color'       => strval($item['color'] ?? ''),
                'premium'     => strval($item['premium'] ?? ''),
                'sum'         => intval($num),
                'state'       => 1,
            ];
        }
    }
}

$total = count($all);
$totalPage = $total > 0 ? (int)ceil($total / $pageSize) : 0;
$slice = array_slice($all, ($pageNo - 1) * $pageSize, $pageSize);

echo json_encode([
    'code'    => 0,
    'msg'     => 'Succeed',
    'msgCode' => 0,
    'data'    => [
        'list'       => $slice,
        'pageNo'     => $pageNo,
        'pageSize'   => $pageSize,
        'totalPage'  => $totalPage,
        'totalCount' => $total,
    ]
]);
?>
