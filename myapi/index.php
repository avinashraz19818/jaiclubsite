<?php
// ==========================================
// MYAPI - Game Data API Only
// Endpoints: /WinGo_1M/*, /WinGo_30S/*, /Lottery/*
// ==========================================
require_once __DIR__ . '/config.php';

$requestUri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$path = trim($requestUri, '/');

$pdo = getDB();
if (!$pdo) {
    apiResponse(1, 'Database connection failed');
}

$parts = explode('/', $path);

// Structure 1: /WinGo_30S/Endpoint.json (new direct API - frontend uses this via VITE_API_URL)
if (count($parts) >= 2 && isset($parts[0]) && strpos($parts[0], '_') !== false) {
    handleNewEndpoints($pdo, $parts);
    return;
}

// Structure 2: /Lottery/Endpoint (legacy compatibility)
if ($parts[0] === 'Lottery') {
    handleLegacyEndpoints($pdo, $parts);
    return;
}

apiResponse(1, 'Invalid endpoint', ['path' => $path]);

// ==========================================
// LEGACY ENDPOINTS (Frontend Compatible)
// ==========================================
function handleLegacyEndpoints($pdo, $parts) {
    // Expected: /Lottery/GetLongDragon, /Lottery/GetGameIssue, etc.
    if (count($parts) < 2) {
        apiResponse(1, 'Invalid legacy endpoint');
    }
    
    $endpoint = $parts[1];
    
    // Get gameCode from POST data or GET params
    $input = json_decode(file_get_contents('php://input'), true);
    $gameCode = $input['gameCode'] ?? $_GET['gameCode'] ?? '';
    
    // Map gameCode to game/variant
    $gameCodeMap = [
        'WinGo_1M'  => ['game' => 'WinGo', 'variant' => '1M'],
        'WinGo_3M'  => ['game' => 'WinGo', 'variant' => '3M'],
        'WinGo_5M'  => ['game' => 'WinGo', 'variant' => '5M'],
        'WinGo_30S' => ['game' => 'WinGo', 'variant' => '30S'],
        'K3_1M'     => ['game' => 'K3', 'variant' => '1M'],
        'K3_3M'     => ['game' => 'K3', 'variant' => '3M'],
        'K3_5M'     => ['game' => 'K3', 'variant' => '5M'],
        'K3_10M'    => ['game' => 'K3', 'variant' => '10M'],
        '5D_1M'     => ['game' => '5D', 'variant' => '1M'],
        '5D_3M'     => ['game' => '5D', 'variant' => '3M'],
        '5D_5M'     => ['game' => '5D', 'variant' => '5M'],
        '5D_10M'    => ['game' => '5D', 'variant' => '10M'],
        'TRX_1M'    => ['game' => 'TRX', 'variant' => '1M'],
        'TRX_3M'    => ['game' => 'TRX', 'variant' => '3M'],
        'TRX_5M'    => ['game' => 'TRX', 'variant' => '5M'],
        'TRX_10M'   => ['game' => 'TRX', 'variant' => '10M'],
    ];
    
    if (!isset($gameCodeMap[$gameCode])) {
        // Try to infer from endpoint params
        $gameCode = $_GET['gameCode'] ?? $input['gameCode'] ?? 'WinGo_30S';
    }
    
    if (!isset($gameCodeMap[$gameCode])) {
        apiResponse(1, 'Unknown gameCode: ' . $gameCode);
    }
    
    $game = $gameCodeMap[$gameCode]['game'];
    $variant = $gameCodeMap[$gameCode]['variant'];
    
    switch ($endpoint) {
        case 'GetLongDragon':
            handleGetLongDragon($pdo, $game, $variant);
            break;
        case 'GetGameIssue':
            handleGetGameIssue($pdo, $game, $variant);
            break;
        case 'GetHistoryIssuePage':
            handleGetHistoryIssuePage($pdo, $game, $variant);
            break;
        case 'GetWinTheLotteryResult':
            handleGetWinTheLotteryResult($pdo, $game, $variant);
            break;
        case 'GetGameInfo':
            handleGetGameInfo($pdo, $game, $variant);
            break;
        case 'GetBetLimit':
            handleGetBetLimit($pdo, $game, $variant);
            break;
        case 'GetGameIntroduce':
            handleGetGameIntroduce($pdo, $game, $variant);
            break;
        case 'GetRegisterState':
            apiResponse(0, 'Succeed', [
                'registerState' => '1',
                'registerStateMsg' => '',
                'registerEmailState' => '1',
                'registerMobileState' => '1',
                'isOpenRegisterSMS' => '1',
                'isOpenRegisterEmail' => '1',
                'hasRegisterCaptcha' => '0',
                'isInvitecode' => '0',
                'registerPrivacyChecked' => '1',
            ]);
            break;
        case 'GetLoginState':
            apiResponse(0, 'Succeed', [
                'loginState' => '1',
                'loginStateMsg' => '',
                'hasLoginCaptcha' => '0',
                'isOpenLoginSMS' => '1',
                'isOpenLoginEmail' => '1',
            ]);
            break;
        default:
            apiResponse(1, 'Unknown legacy endpoint: ' . $endpoint);
    }
}

// ==========================================
// NEW ENDPOINTS (Direct API)
// ==========================================
function handleNewEndpoints($pdo, $parts) {
    $gameVariant = $parts[0];
    $endpoint = $parts[1];
    
    $gameVariantMap = [
        'WinGo_1M'  => ['game' => 'WinGo', 'variant' => '1M'],
        'WinGo_3M'  => ['game' => 'WinGo', 'variant' => '3M'],
        'WinGo_5M'  => ['game' => 'WinGo', 'variant' => '5M'],
        'WinGo_30S' => ['game' => 'WinGo', 'variant' => '30S'],
        'K3_1M'     => ['game' => 'K3', 'variant' => '1M'],
        'K3_3M'     => ['game' => 'K3', 'variant' => '3M'],
        'K3_5M'     => ['game' => 'K3', 'variant' => '5M'],
        'K3_10M'    => ['game' => 'K3', 'variant' => '10M'],
        '5D_1M'     => ['game' => '5D', 'variant' => '1M'],
        '5D_3M'     => ['game' => '5D', 'variant' => '3M'],
        '5D_5M'     => ['game' => '5D', 'variant' => '5M'],
        '5D_10M'    => ['game' => '5D', 'variant' => '10M'],
        'TRX_1M'    => ['game' => 'TRX', 'variant' => '1M'],
        'TRX_3M'    => ['game' => 'TRX', 'variant' => '3M'],
        'TRX_5M'    => ['game' => 'TRX', 'variant' => '5M'],
        'TRX_10M'   => ['game' => 'TRX', 'variant' => '10M'],
    ];
    
    if (!isset($gameVariantMap[$gameVariant])) {
        apiResponse(1, 'Unknown game variant: ' . $gameVariant);
    }
    
    $game = $gameVariantMap[$gameVariant]['game'];
    $variant = $gameVariantMap[$gameVariant]['variant'];
    
    // Remove .json suffix if present
    $endpoint = str_replace('.json', '', $endpoint);
    
    switch ($endpoint) {
        case 'GetHistoryIssuePage':
            handleGetHistoryIssuePage($pdo, $game, $variant);
            break;
        case 'GetGameIssue':
            handleGetGameIssue($pdo, $game, $variant);
            break;
        case 'GetLongDragon':
            handleGetLongDragon($pdo, $game, $variant);
            break;
        case 'GetWinTheLotteryResult':
            handleGetWinTheLotteryResult($pdo, $game, $variant);
            break;
        case 'RegisterState':
            apiResponse(0, 'Succeed', [
                'registerState' => '1',
                'registerStateMsg' => '',
                'registerEmailState' => '1',
                'registerMobileState' => '1',
                'isOpenRegisterSMS' => '1',
                'isOpenRegisterEmail' => '1',
                'hasRegisterCaptcha' => '0',
                'isInvitecode' => '0',
                'registerPrivacyChecked' => '1',
            ]);
            break;
        case 'LoginState':
            apiResponse(0, 'Succeed', [
                'loginState' => '1',
                'loginStateMsg' => '',
                'hasLoginCaptcha' => '0',
                'isOpenLoginSMS' => '1',
                'isOpenLoginEmail' => '1',
            ]);
            break;
        case 'Login':
            $input = json_decode(file_get_contents('php://input'), true);
            $username = $input['username'] ?? '';
            $password = $input['password'] ?? '';
            if ($username && $password) {
                apiResponse(0, 'Succeed', [
                    'token' => 't-' . time(),
                    'tokenHeader' => 'Bearer ',
                    'userId' => 1,
                ]);
            } else {
                apiResponse(1, 'Invalid credentials');
            }
            break;
        case 'GetUserInfo':
            apiResponse(0, 'Succeed', [
                'id' => 1,
                'username' => 'test',
                'balance' => '1000.00',
                'mobile' => '1234567890',
            ]);
            break;
        case 'RefreshToken':
            apiResponse(0, 'Succeed', [
                'token' => 'new-t-' . time(),
                'tokenHeader' => 'Bearer ',
                'refreshToken' => 'rt-' . time(),
            ]);
            break;
        default:
            apiResponse(1, 'Unknown endpoint: ' . $endpoint);
    }
}

// ==========================================
// ADDITIONAL LEGACY HANDLERS
// ==========================================
function handleGetGameInfo($pdo, $game, $variant) {
    global $GAME_CONFIG;
    $config = $GAME_CONFIG[$game][$variant];
    $period = getCurrentPeriod($pdo, $game, $variant);
    $interval = $config['interval'];
    
    $gameNames = ['WinGo' => 'WinGo', 'K3' => 'K3', '5D' => '5D', 'TRX' => 'TRX'];
    $variantNames = ['1M' => '1 Min', '3M' => '3 Min', '5M' => '5 Min', '10M' => '10 Min', '30S' => '30 Sec'];
    
    apiResponse(0, 'Succeed', [
        'gameCode' => $game . '_' . $variant,
        'gameName' => $gameNames[$game] . ' ' . $variantNames[$variant],
        'lotteryCode' => $game,
        'state' => 1,
        'interval' => $interval,
        'betScopes' => [10, 50, 100, 500, 1000],
        'betMultiples' => [1, 2, 5, 10, 20, 50, 100],
        'rates' => [],
    ]);
}

function handleGetBetLimit($pdo, $game, $variant) {
    apiResponse(0, 'Succeed', [
        'minAmount' => 10,
        'maxAmount' => 10000,
    ]);
}

function handleGetGameIntroduce($pdo, $game, $variant) {
    apiResponse(0, 'Succeed', [
        'title' => 'Game Rules',
        'content' => '<p>Game rules here</p>',
    ]);
}

// ==========================================
// ENDPOINT HANDLERS
// ==========================================

function handleGetHistoryIssuePage($pdo, $game, $variant) {
    global $GAME_CONFIG;
    $config = $GAME_CONFIG[$game][$variant];
    
    $pageNo = isset($_GET['pageNo']) ? max(1, intval($_GET['pageNo'])) : 1;
    $pageSize = isset($_GET['pageSize']) ? min(100, max(1, intval($_GET['pageSize']))) : 20;
    $offset = ($pageNo - 1) * $pageSize;
    
    $suffix = $config['table_suffix'];
    $table = 'gellaluhogiondu_phalitansa' . $suffix;
    
    // Get total count
    $countStmt = $pdo->query("SELECT COUNT(*) as total FROM `$table`");
    $total = (int)$countStmt->fetchColumn();
    
    // Get data
    $stmt = $pdo->prepare("SELECT kalaparichaya AS issueNumber, phalitansa AS number, banna AS colour FROM `$table` ORDER BY kramasankhye DESC LIMIT :limit OFFSET :offset");
    $stmt->bindValue(':limit', $pageSize, PDO::PARAM_INT);
    $stmt->bindValue(':offset', $offset, PDO::PARAM_INT);
    $stmt->execute();
    $rows = $stmt->fetchAll();
    
    // Fallback to external API if no data
    if (empty($rows)) {
        $rows = fetchFromExternalAPI($game, $variant, $pageSize);
        $total = count($rows);
    }
    
    $totalPages = ceil($total / $pageSize);
    
    apiResponse(0, 'Succeed', [
        'list' => $rows,
        'totalPage' => $totalPages,
        'pageNo' => $pageNo,
        'pageSize' => $pageSize,
        'totalCount' => $total,
    ]);
}

function handleGetGameIssue($pdo, $game, $variant) {
    global $GAME_CONFIG;
    $config = $GAME_CONFIG[$game][$variant];
    
    $period = getCurrentPeriod($pdo, $game, $variant);
    $interval = $config['interval'];
    
    $startTime = $period['dinankavannuracisi'];
    $endTime = date('Y-m-d H:i:s', strtotime("+{$interval} seconds", strtotime($startTime)));
    
    apiResponse(0, 'Succeed', [
        'current' => [
            'issueNumber' => $period['atadaaidi'],
            'startTime' => $startTime,
            'endTime' => $endTime,
        ],
        'next' => null,
        'intervalMinute' => $interval / 60,
        'state' => 1, // 1 = open for betting
    ], [
        'serviceTime' => time() * 1000,
    ]);
}

function handleGetLongDragon($pdo, $game, $variant) {
    global $GAME_CONFIG;
    $config = $GAME_CONFIG[$game][$variant];
    
    // Get current period
    $period = getCurrentPeriod($pdo, $game, $variant);
    $interval = $config['interval'];
    
    $startTime = $period['dinankavannuracisi'];
    $endTime = date('Y-m-d H:i:s', strtotime("+{$interval} seconds", strtotime($startTime)));
    
    // Get recent history for dragon/tiger
    $history = getHistory($pdo, $game, $variant, 10);
    
    $gameNames = [
        'WinGo' => 'WinGo',
        'K3' => 'K3',
        '5D' => '5D',
        'TRX' => 'TRX',
    ];
    
    $variantNames = [
        '1M' => '1 Min',
        '3M' => '3 Min',
        '5M' => '5 Min',
        '10M' => '10 Min',
        '30S' => '30 Sec',
    ];
    
    $data = [
        'lotteryGameType' => 0,
        'issueNumber' => $period['atadaaidi'],
        'startTime' => $startTime,
        'endTime' => $endTime,
        'type' => $config['type_id'],
        'lotteryName' => $gameNames[$game] . ' ' . $variantNames[$variant],
        'issue' => 5,
        'gameType' => $game === 'WinGo' ? 2 : ($game === 'K3' ? 4 : ($game === '5D' ? 3 : 5)),
        'remark' => $game === 'WinGo' ? 'BIG,SMALL,COLOR' : 'TIE,BIG,SMALL',
        'gameResult' => 'L',
        'intervalM' => $interval / 60,
        'scope' => '10|50|100|500|1000',
        'betMultiple' => '1|2|5|10|20|50|100',
        'playRate' => null,
        'bettingGameType' => $config['type_id'],
        'history' => $history,
    ];
    
    apiResponse(0, 'Succeed', ['list' => [$data]], [
        'serviceTime' => time() * 1000,
    ]);
}

function handleGetWinTheLotteryResult($pdo, $game, $variant) {
    global $GAME_CONFIG;
    $config = $GAME_CONFIG[$game][$variant];
    
    // This endpoint requires POST with issueNumber
    $input = json_decode(file_get_contents('php://input'), true);
    $issueNumber = $input['issueNumber'][0] ?? '';
    
    if (!$issueNumber) {
        apiResponse(7, 'Param is Invalid');
    }
    
    $suffix = $config['table_suffix'];
    $betTable = 'bajikattuttate' . $suffix;
    
    // For demo, return the latest result
    $stmt = $pdo->prepare("SELECT ergebnis AS number, phalaphala, sesabida FROM `$betTable` WHERE kalaparichaya = :issue ORDER BY parichaya DESC LIMIT 1");
    $stmt->execute([':issue' => $issueNumber]);
    $row = $stmt->fetch();
    
    if (!$row) {
        // Fallback to history
        $history = getHistory($pdo, $game, $variant, 1);
        if ($history) {
            $row = [
                'number' => $history[0]['number'],
                'phalaphala' => 'gagner',
                'sesabida' => 0,
            ];
        } else {
            $row = ['number' => '0', 'phalaphala' => 'perte', 'sesabida' => 0];
        }
    }
    
    $num = (int)$row['number'];
    $color = '';
    if ($num === 0 || $num === 5) $color = 'red,violet';
    elseif (in_array($num, [1,3,7,9])) $color = 'green';
    else $color = 'red';
    
    $state = $row['phalaphala'] === 'gagner' ? 1 : 0;
    
    apiResponse(0, 'Succeed', [[
        'issueNumber' => $issueNumber,
        'number' => (string)$num,
        'colour' => $color,
        'winAmount' => (float)$row['sesabida'],
        'typeName' => $config['type_id'],
        'state' => $state,
    ]]);
}

// ==========================================
// AUTH PROXY TO IN999
// ==========================================
function proxyToIn999($path) {
    $in999Url = 'https://in999.club9.eu.cc/api/webapi/' . implode('/', array_slice(explode('/', $path), 2));
    
    $ch = curl_init($in999Url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
    curl_setopt($ch, CURLOPT_CUSTOMREQUEST, $_SERVER['REQUEST_METHOD']);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Content-Type: application/json',
        'Authorization: ' . ($_SERVER['HTTP_AUTHORIZATION'] ?? ''),
    ]);
    
    if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
        $input = file_get_contents('php://input');
        curl_setopt($ch, CURLOPT_POSTFIELDS, $input);
    }
    
    if (!empty($_SERVER['QUERY_STRING'])) {
        $in999Url .= '?' . $_SERVER['QUERY_STRING'];
        curl_setopt($ch, CURLOPT_URL, $in999Url);
    }
    
    