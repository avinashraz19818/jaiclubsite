<?php
// GetWinTheLotteryResult - Returns result for a specific issue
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

// Fetch from external API
$FILES = [
    1 => "WinGo_1M/GetHistoryIssuePage.json",
    2 => "WinGo_3M/GetHistoryIssuePage.json",
    3 => "WinGo_5M/GetHistoryIssuePage.json",
    4 => "WinGo_30S/GetHistoryIssuePage.json"
];

$BASE_URL = "https://draw.ar-lottery01.com/WinGo";

if (!isset($FILES[$type])) {
    echo json_encode([
        'code' => 0,
        'msg' => 'Succeed',
        'msgCode' => 0,
        'data' => ['status' => null, 'data' => null]
    ]);
    exit();
}

$url = $BASE_URL . "/" . $FILES[$type];

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
curl_setopt($ch, CURLOPT_USERAGENT, 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36');
curl_setopt($ch, CURLOPT_TIMEOUT, 10);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($httpCode == 200 && $response) {
    $json = json_decode($response, true);
    
    if (isset($json['data']['list'])) {
        foreach ($json['data']['list'] as $item) {
            if (($item['issueNumber'] ?? '') == $issueNumber) {
                $number = $item['number'] ?? 0;
                
                // Determine color
                if ($number == 0) $color = 'red,violet';
                elseif ($number == 5) $color = 'green,violet';
                elseif (in_array($number, [1,3,7,9])) $color = 'green';
                elseif (in_array($number, [2,4,6,8])) $color = 'red';
                else $color = '';
                
                $premium = $item['premium'] ?? 0;
                $sum = $item['sum'] ?? 0;
                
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
                            'premium' => $premium,
                            'sum' => $sum,
                            'state' => 1
                        ]
                    ]
                ]);
                exit();
            }
        }
    }
}

// Not found
echo json_encode([
    'code' => 0,
    'msg' => 'Succeed',
    'msgCode' => 0,
    'data' => ['status' => null, 'data' => null]
]);
?>