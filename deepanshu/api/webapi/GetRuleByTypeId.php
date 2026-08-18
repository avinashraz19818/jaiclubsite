<?php
// GetRuleByTypeId - Returns game rules for a type

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=utf-8");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$typeId = isset($_GET['typeId']) ? intval($_GET['typeId']) : (isset($_POST['typeId']) ? intval($_POST['typeId']) : 1);

$rules = [
    1 => 'WinGo 1 Min - Draw every 1 minute',
    2 => 'WinGo 3 Min - Draw every 3 minutes',
    3 => 'WinGo 5 Min - Draw every 5 minutes',
    30 => 'WinGo 30 Sec - Draw every 30 seconds',
];

echo json_encode([
    'code' => 0,
    'msg' => 'Succeed',
    'msgCode' => 0,
    'data' => [
        'gamePresentation' => $rules[$typeId] ?? 'WinGo Game',
        'rule' => 'Bet on Big/Small, Odd/Even, Color (Green/Red/Violet)'
    ]
]);
?>