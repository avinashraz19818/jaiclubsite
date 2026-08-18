<?php
// GetEmerdList - Returns history results for Wingo games
// Fetches from external API like result.html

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

// Map type to external API file
$FILES = [
    1 => "WinGo_1M/GetHistoryIssuePage.json",   // 1 minute
    2 => "WinGo_3M/GetHistoryIssuePage.json",   // 3 minutes
    3 => "WinGo_5M/GetHistoryIssuePage.json",   // 5 minutes
    4 => "WinGo_30S/GetHistoryIssuePage.json"   // 30 seconds
];

$BASE_URL = "https://draw.ar-lottery01.com/WinGo";

if (!isset($FILES[$type])) {
    echo json_encode([
        'code' => 0,
        'msg' => 'Succeed',
        'msgCode' => 0,
        'data' => ['list' => []]
    ]);
    exit;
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
        $formattedList = [];
        foreach ($json['data']['list'] as $item) {
            $formattedList[] = [
                'issueNumber' => $item['issueNumber'] ?? '',
                'number' => $item['number'] ?? 0,
                'color' => $item['color'] ?? '',
                'premium' => $item['premium'] ?? 0,
                'sum' => $item['sum'] ?? 0,
                'state' => 1
            ];
        }
        
        echo json_encode([
            'code' => 0,
            'msg' => 'Succeed',
            'msgCode' => 0,
            'data' => ['list' => $formattedList]
        ]);
    } else {
        echo json_encode([
            'code' => 0,
            'msg' => 'Succeed',
            'msgCode' => 0,
            'data' => ['list' => []]
        ]);
    }
} else {
    echo json_encode([
        'code' => 0,
        'msg' => 'Succeed',
        'msgCode' => 0,
        'data' => ['list' => []]
    ]);
}
?>