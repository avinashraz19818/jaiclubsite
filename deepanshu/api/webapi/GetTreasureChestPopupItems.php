<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

header('Content-Type: application/json');

include("conn.php");

$response = [];

$sql = "SELECT * FROM treasure_items WHERE status=1";
$result = mysqli_query($conn, $sql);

if (!$result) {
    die("SQL Error: " . mysqli_error($conn));
}

$data = [];

while ($row = mysqli_fetch_assoc($result)) {

    $amount = rand($row['min_amount'], $row['max_amount']);

    $data[] = [
        "itemName" => $row['item_name'],
        "type" => $row['reward_type'],
        "amount" => $amount
    ];
}

$response["status"] = 1;
$response["msg"] = "Success";
$response["data"] = $data;

echo json_encode($response);
?>