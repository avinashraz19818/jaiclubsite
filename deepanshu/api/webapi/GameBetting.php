<?php
// GameBetting - Handles Wingo betting
// Forwards to backend or processes locally

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=utf-8");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With, AR-REAL-IP");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['code' => 11, 'msg' => 'Method not allowed', 'msgCode' => 12]);
    exit();
}

date_default_timezone_set("Asia/Kolkata");

$input = file_get_contents("php://input");
$data = json_decode($input, true);

if (!$data) {
    echo json_encode(['code' => 7, 'msg' => 'Invalid JSON', 'msgCode' => 6]);
    exit();
}

$required = ['gameCode', 'issueNumber', 'amount', 'betMultiple', 'betContent'];
foreach ($required as $field) {
    if (!isset($data[$field])) {
        echo json_encode(['code' => 7, 'msg' => "Missing $field", 'msgCode' => 6]);
        exit();
    }
}

// For now, just return success (simulate bet placed)
// In production, this would save to database and process the bet
echo json_encode([
    'code' => 0,
    'msg' => 'Succeed',
    'msgCode' => 0,
    'data' => ['orderId' => 'ORDER_' . time() . '_' . rand(1000, 9999)]
]);
?>