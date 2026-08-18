<?php
// GetTRXtypeList - Returns TRX game types

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=utf-8");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$data = [
    ['typeID' => 13, 'typeName' => 'TRX 1min'],
    ['typeID' => 14, 'typeName' => 'TRX 3min'],
    ['typeID' => 15, 'typeName' => 'TRX 5min'],
    ['typeID' => 16, 'typeName' => 'TRX 10min'],
];

echo json_encode([
    'code' => 0,
    'msg' => 'Succeed',
    'msgCode' => 0,
    'data' => $data
]);
?>