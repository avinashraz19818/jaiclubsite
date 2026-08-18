<?php
// Wingo Result API - Fetches from external API (like result.html)
// Supports: 30sec (type=4), 1min (type=1), 3min (type=2), 5min (type=3)

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=utf-8");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

date_default_timezone_set("Asia/Kolkata");

// Configuration - matching hackall/api.php
$BASE_URL = "https://draw.ar-lottery01.com/WinGo";
$FILES = [
    1 => "WinGo_1M/GetHistoryIssuePage.json",   // 1 minute
    2 => "WinGo_3M/GetHistoryIssuePage.json",   // 3 minutes
    3 => "WinGo_5M/GetHistoryIssuePage.json",   // 5 minutes
    4 => "WinGo_30S/GetHistoryIssuePage.json"   // 30 seconds
];

// Get type from GET or POST
$type = 1;
if (isset($_GET['type'])) {
    $type = intval($_GET['type']);
} elseif (isset($_POST['type'])) {
    $type = intval($_POST['type']);
}

// Also check for gameType parameter (used by frontend)
if (isset($_GET['gameType'])) {
    $gameType = intval($_GET['gameType']);
    // Map gameType to our type
    if ($gameType === 5) $type = 4; // 30sec
    elseif ($gameType === 1) $type = 1; // 1min
    elseif ($gameType === 3) $type = 2; // 3min
    elseif ($gameType === 2) $type = 3; // 5min
}

if (!isset($FILES[$type])) {
    echo json_encode([
        'code' => 7,
        'msg' => 'Invalid game type',
        'msgCode' => 6,
        'data' => ['list' => []]
    ]);
    exit;
}

$url = $BASE_URL . "/" . $FILES[$type];

// Use cURL to fetch data (Bypasses Browser CORS/403)
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
curl_setopt($ch, CURLOPT_USERAGENT, 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');
curl_setopt($ch, CURLOPT_TIMEOUT, 10);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($httpCode == 200 && $response) {
    $json = json_decode($response, true);
    
    // External API returns: {code: 0, data: {list: [...]}}
    // Frontend expects: {code: 0, data: {list: [...]}}
    if (isset($json['data']['list'])) {
        // Transform the data to match frontend format
        $formattedList = [];
        foreach ($json['data']['list'] as $item) {
            // Map external API fields to frontend expected fields
            $formattedList[] = [
                'issueNumber' => $item['issueNumber'] ?? '',
                'number' => $item['number'] ?? 0,
                'color' => $item['color'] ?? '',
                'premium' => $item['premium'] ?? 0,
                'sum' => $item['sum'] ?? 0,
                'state' => 1 // Assume won for display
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
    // Return empty structure on failure
    echo json_encode([
        'code' => 0,
        'msg' => 'Succeed',
        'msgCode' => 0,
        'data' => ['list' => []]
    ]);
}
?>