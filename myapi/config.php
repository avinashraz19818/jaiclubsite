<?php
// ==========================================
// MYAPI CONFIG - Central Configuration
// ==========================================
// Database Configuration
define('DB_HOST', 'localhost');
define('DB_NAME', 'club532583_api');
define('DB_USER', 'your_username');
define('DB_PASS', 'your_password');
define('DB_CHARSET', 'utf8mb4');

// Game Configuration
$GAME_CONFIG = [
    'WinGo' => [
        '1M'  => ['interval' => 60,    'table_suffix' => '',     'type_id' => 1,  'lottery_code' => 'WinGo_1M'],
        '3M'  => ['interval' => 180,   'table_suffix' => '_drei','type_id' => 2,  'lottery_code' => 'WinGo_3M'],
        '5M'  => ['interval' => 300,   'table_suffix' => '_funf','type_id' => 3,  'lottery_code' => 'WinGo_5M'],
        '30S' => ['interval' => 30,    'table_suffix' => '30',   'type_id' => 30, 'lottery_code' => 'WinGo_30S'],
    ],
    'K3' => [
        '1M'  => ['interval' => 60,    'table_suffix' => '_kemuru',     'type_id' => 5,  'lottery_code' => 'K3_1M'],
        '3M'  => ['interval' => 180,   'table_suffix' => '_kemuru_drei','type_id' => 6,  'lottery_code' => 'K3_3M'],
        '5M'  => ['interval' => 300,   'table_suffix' => '_kemuru_funf','type_id' => 7,  'lottery_code' => 'K3_5M'],
        '10M' => ['interval' => 600,   'table_suffix' => '_kemuru_zehn','type_id' => 8,  'lottery_code' => 'K3_10M'],
    ],
    '5D' => [
        '1M'  => ['interval' => 60,    'table_suffix' => '_aidudi',     'type_id' => 9,  'lottery_code' => '5D_1M'],
        '3M'  => ['interval' => 180,   'table_suffix' => '_aidudi_drei','type_id' => 10, 'lottery_code' => '5D_3M'],
        '5M'  => ['interval' => 300,   'table_suffix' => '_aidudi_funf','type_id' => 11, 'lottery_code' => '5D_5M'],
        '10M' => ['interval' => 600,   'table_suffix' => '_aidudi_zehn','type_id' => 12, 'lottery_code' => '5D_10M'],
    ],
    'TRX' => [
        '1M'  => ['interval' => 60,    'table_suffix' => '_trx',     'type_id' => 13, 'lottery_code' => 'TRX_1M'],
        '3M'  => ['interval' => 180,   'table_suffix' => '_trx_drei','type_id' => 14, 'lottery_code' => 'TRX_3M'],
        '5M'  => ['interval' => 300,   'table_suffix' => '_trx_funf','type_id' => 15, 'lottery_code' => 'TRX_5M'],
        '10M' => ['interval' => 600,   'table_suffix' => '_trx_zehn','type_id' => 16, 'lottery_code' => 'TRX_10M'],
    ],
];

// External API Fallback (if DB empty)
$EXTERNAL_API = [
    'WinGo' => 'https://draw.ar-lottery01.com/WinGo/',
    'K3'    => 'https://draw.ar-lottery01.com/K3/',
    '5D'    => 'https://draw.ar-lottery01.com/5D/',
    'TRX'   => 'https://draw.ar-lottery01.com/TRX/',
];

// CORS Settings
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json; charset=utf-8');

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Database Connection
function getDB() {
    static $pdo = null;
    if ($pdo === null) {
        try {
            $pdo = new PDO(
                "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=" . DB_CHARSET,
                DB_USER,
                DB_PASS,
                [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]
            );
        } catch (PDOException $e) {
            return null;
        }
    }
    return $pdo;
}

// Generate period ID based on current time
function generatePeriodId($game, $interval) {
    $prefix = date('Ymd');
    $gameCode = $game === 'WinGo' ? '05' : ($game === 'K3' ? '03' : ($game === '5D' ? '04' : '06'));
    
    $secondsInDay = time() % 86400;
    $sequence = intval($secondsInDay / $interval) + 1;
    
    return $prefix . $gameCode . str_pad($sequence, 4, '0', STR_PAD_LEFT);
}

// Get current period from DB or generate
function getCurrentPeriod($pdo, $game, $variant) {
    global $GAME_CONFIG;
    $config = $GAME_CONFIG[$game][$variant];
    $suffix = $config['table_suffix'];
    $table = 'gelluonduhogu' . $suffix;
    
    $stmt = $pdo->query("SELECT atadaaidi, dinankavannuracisi FROM `$table` ORDER BY kramasankhye DESC LIMIT 1");
    $row = $stmt->fetch();
    
    if ($row) {
        return $row;
    }
    
    // Generate new period
    $periodId = generatePeriodId($game, $config['interval']);
    $now = date('Y-m-d H:i:s');
    $pdo->exec("INSERT INTO `$table` (`atadaaidi`, `dinankavannuracisi`) VALUES ('$periodId', '$now')");
    
    return ['atadaaidi' => $periodId, 'dinankavannuracisi' => $now];
}

// Get history from DB
function getHistory($pdo, $game, $variant, $limit = 20) {
    global $GAME_CONFIG;
    $config = $GAME_CONFIG[$game][$variant];
    $suffix = $config['table_suffix'];
    $table = 'gellaluhogiondu_phalitansa' . $suffix;
    
    $stmt = $pdo->query("SELECT kalaparichaya AS issueNumber, phalitansa AS number, banna AS colour FROM `$table` ORDER BY kramasankhye DESC LIMIT $limit");
    $rows = $stmt->fetchAll();
    
    // If no data, fetch from external API
    if (empty($rows)) {
        return fetchFromExternalAPI($game, $variant, $limit);
    }
    
    return $rows;
}

// Fetch from external API as fallback
function fetchFromExternalAPI($game, $variant, $limit) {
    global $EXTERNAL_API;
    $url = $EXTERNAL_API[$game] . $game . '_' . $variant . '.json';
    
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
    curl_setopt($ch, CURLOPT_USERAGENT, 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36');
    curl_setopt($ch, CURLOPT_TIMEOUT, 10);
    
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    
    if ($httpCode === 200 && $response) {
        $data = json_decode($response, true);
        if (isset($data['data']['list'])) {
            return array_slice($data['data']['list'], 0, $limit);
        }
    }
    
    // Return mock data if everything fails
    return generateMockData($game, $variant, $limit);
}

// Generate mock data for testing
function generateMockData($game, $variant, $limit) {
    global $GAME_CONFIG;
    $config = $GAME_CONFIG[$game][$variant];
    $interval = $config['interval'];
    
    $data = [];
    $baseTime = time();
    $basePeriod = generatePeriodId($game, $interval);
    
    for ($i = 0; $i < $limit; $i++) {
        $num = rand(0, 9);
        $color = '';
        if ($num === 0 || $num === 5) $color = 'violet';
        elseif (in_array($num, [1,3,7,9])) $color = 'green';
        else $color = 'red';
        
        $period = (int)$basePeriod - $i;
        $data[] = [
            'issueNumber' => (string)$period,
            'number' => (string)$num,
            'colour' => $color,
            'bigSmall' => $num >= 5 ? 'Big' : 'Small',
        ];
    }
    
    return $data;
}

// Standard API Response
function apiResponse($code = 0, $msg = 'Succeed', $data = [], $extra = []) {
    $response = [
        'code' => $code,
        'msg' => $msg,
        'msgCode' => $code,
        'serviceNowTime' => date('Y-m-d H:i:s'),
        'data' => $data,
    ];
    $response = array_merge($response, $extra);
    echo json_encode($response, JSON_UNESCAPED_UNICODE);
    exit;
}