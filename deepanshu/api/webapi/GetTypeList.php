<?php
// GetTypeList - Returns Wingo game types
// The WinGo game list page reads: typeID, typeName and intervalM (minutes per round).
// intervalM is REQUIRED - without it the page countdown breaks (NaN) and the
// page keeps showing the loading state forever.
//
// NOTE: WinGo 10min (typeID 4) has been REMOVED as requested - only
// 30sec / 1min / 3min / 5min are offered to the app.

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=utf-8");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$scope       = '10|50|100|500|1000';
$betMultiple = '1|2|5|10|20|50|100';

$data = [
    ['typeID' => 30, 'typeName' => 'wingo 30sec', 'intervalM' => 0.5, 'scope' => $scope, 'betMultiple' => $betMultiple, 'sort' => 4],
    ['typeID' => 1,  'typeName' => 'wingo 1min',  'intervalM' => 1,   'scope' => $scope, 'betMultiple' => $betMultiple, 'sort' => 3],
    ['typeID' => 2,  'typeName' => 'wingo 3min',  'intervalM' => 3,   'scope' => $scope, 'betMultiple' => $betMultiple, 'sort' => 2],
    ['typeID' => 3,  'typeName' => 'wingo 5min',  'intervalM' => 5,   'scope' => $scope, 'betMultiple' => $betMultiple, 'sort' => 1],
];

echo json_encode([
    'code'    => 0,
    'msg'     => 'Succeed',
    'msgCode' => 0,
    'data'    => $data
]);
?>
