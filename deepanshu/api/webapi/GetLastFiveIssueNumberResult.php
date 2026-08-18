<?php
// GetLastFiveIssueNumberResult - Returns last 5 issues

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=utf-8");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$type = isset($_GET['type']) ? intval($_GET['type']) : (isset($_POST['type']) ? intval($_POST['type']) : 1);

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
        'data' => ['list' => []]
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
        // Take first 5 items
        $list = array_slice($json['data']['list'], 0, 5);
        $formattedList = [];
        foreach ($list as $item) {
            $number = $item['number'] ?? 0;
            if ($number == 0) $color = 'red,violet';
            elseif ($number == 5) $color = 'green,violet';
            elseif (in_array($number, [1,3,7,9])) $color = 'green';
            elseif (in_array($number, [2,4,6,8])) $color = 'red';
            else $color = '';
            
            $formattedList[] = [
                'issueNumber' => $item['issueNumber'] ?? '',
                'number' => $number,
                'color' => $color,
                'premium' => $item['premium'] ?? 0,
                'sum' => $item['sum'] ?? 0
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