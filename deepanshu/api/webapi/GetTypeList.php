<?php
// GetTypeList - Returns Wingo game types
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=utf-8");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$data = [
    ['typeID' => 30, 'typeName' => 'wingo 30sec'],
    ['typeID' => 1, 'typeName' => 'wingo 1min'],
    ['typeID' => 2, 'typeName' => 'wingo 3min'],
    ['typeID' => 3, 'typeName' => 'wingo 5min'],
];

echo json_encode([
    'code' => 0,
    'msg' => 'Succeed',
    'msgCode' => 0,
    'data' => $data
]);
?>