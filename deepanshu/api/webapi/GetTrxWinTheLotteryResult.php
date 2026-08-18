<?php
// GetTrxWinTheLotteryResult - Returns TRX result for specific issue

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

$issueNumber = '';
if (isset($_GET['issueNumber'])) {
    $issueNumber = $_GET['issueNumber'];
} elseif (isset($_POST['issueNumber'])) {
    $issueNumber = $_POST['issueNumber'];
}

if (!$issueNumber) {
    echo json_encode([
        'code' => 0,
        'msg' => 'Succeed',
        'msgCode' => 0,
        'data' => ['status' => null, 'data' => null]
    ]);
    exit();
}

// For TRX, we don't have an external API, so return mock data
$number = rand(0, 9);

if ($number == 0) $color = 'red,violet';
elseif ($number == 5) $color = 'green,violet';
elseif (in_array($number, [1,3,7,9])) $color = 'green';
elseif (in_array($number, [2,4,6,8])) $color = 'red';
else $color = '';

echo json_encode([
    'code' => 0,
    'msg' => 'Succeed',
    'msgCode' => 0,
    'data' => [
        'status' => 1,
        'data' => [
            'issueNumber' => $issueNumber,
            'number' => $number,
            'color' => $color,
            'premium' => 0,
            'sum' => 0,
            'state' => 1
        ]
    ]
]);
?>