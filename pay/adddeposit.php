<?php
include("../serive/samparka.php");
session_start();

// Set JSON response header
header('Content-Type: application/json; charset=utf-8');

// Check if request method is POST
if ($_SERVER['REQUEST_METHOD'] != 'POST') {
    echo json_encode([
        'code' => 405,
        'message' => 'Illegal access! Only POST requests allowed.'
    ]);
    exit;
}

date_default_timezone_set('Asia/Kolkata');
$shnunc = date("Y-m-d H:i:s");

// Get and sanitize inputs
$userId = isset($_POST['userId']) ? mysqli_real_escape_string($conn, $_POST['userId']) : '';
$token = isset($_POST['token']) ? mysqli_real_escape_string($conn, $_POST['token']) : '';
$amt = isset($_POST['amt']) ? mysqli_real_escape_string($conn, $_POST['amt']) : '';
$ref_num = isset($_POST['refnum']) ? mysqli_real_escape_string($conn, $_POST['refnum']) : '';
$srl = isset($_POST['srl']) ? mysqli_real_escape_string($conn, $_POST['srl']) : '0';
$source = isset($_POST['source']) ? mysqli_real_escape_string($conn, $_POST['source']) : null;
$upi = isset($_POST['upi']) ? mysqli_real_escape_string($conn, $_POST['upi']) : null;

// Validate required fields
if(empty($userId) || empty($ref_num) || empty($amt)) {
    echo json_encode([
        'code' => 400,
        'message' => 'Missing required fields: userId, refnum, or amt'
    ]);
    exit;
}

// Check if user exists and get user details
$userQuery = "SELECT id, mobile, codechorkamukala, createdate, status FROM shonu_subjects WHERE id = '$userId' LIMIT 1";
$userResult = mysqli_query($conn, $userQuery);

if(mysqli_num_rows($userResult) == 0) {
    echo json_encode([
        'code' => 404,
        'message' => 'User not found'
    ]);
    exit;
}

$userData = mysqli_fetch_assoc($userResult);
$userName = '91' . $userData['mobile'];
$nickName = $userData['codechorkamukala'];
$createdate = $userData['createdate'];
$userStatus = $userData['status'];

// Generate token for verification (if token is provided)
if(!empty($token)) {
    $knbdstr = '{"userId":' . $userId . ',"userPhoto":"1","userName":' . $userName . ',"nickName":"' . $nickName . '","createdate":"' . $createdate . '"}';
    $shonusign = strtoupper(hash('sha256', $knbdstr));
    
    if($shonusign != $token) {
        echo json_encode([
            'code' => 10000,
            'success' => 'false',
            'message' => 'Sorry, The system is busy, please try again later!'
        ]);
        exit;
    }
}

// Check if UTR already exists
$refCheck = mysqli_query($conn, "SELECT shonu FROM `thevani` WHERE `ullekha` = '$ref_num'");
if(mysqli_num_rows($refCheck) >= 1) {
    echo "2"; // UTR already exists
    exit;
}

// Check time limit (60 seconds between deposits)
$dateQuery = mysqli_query($conn, "SELECT dinankavannuracisi FROM `thevani` WHERE `balakedara` = '$userId' ORDER BY shonu DESC LIMIT 1");
if(mysqli_num_rows($dateQuery) > 0) {
    $dateArray = mysqli_fetch_array($dateQuery);
    $compdate = strtotime($dateArray['dinankavannuracisi']) + 60;
    if($compdate >= time()) {
        echo "3"; // Time limit not reached
        exit;
    }
}

// Check if user has active pending status
$statusQuery = mysqli_query($conn, "SELECT kramasankhye FROM `amanatugolisu` WHERE `byabaharkarta` = '$userId' AND `sthiti` = '1'");
if(mysqli_num_rows($statusQuery) >= 1) {
    echo "4"; // User has active pending status
    exit;
}

// Check user status
if($userStatus != 1) {
    echo "4"; // User status is not active
    exit;
}

// Get user email/mobile
$emailQuery = mysqli_query($conn, "SELECT mobile FROM `shonu_subjects` WHERE `id` = '$userId'");
$emailData = mysqli_fetch_array($emailQuery);
$email = $emailData['mobile'];

$currentDate = date("Y-m-d H:i:s");

// Convert USDT amount if source is USDT
if($source == 'usdt') {
    $amt = $amt * 93;
}

// Clean amount (ensure it's numeric)
$amt = floatval($amt);

// Insert deposit record
$depositQuery = "INSERT INTO `thevani` 
    (`payid`, `balakedara`, `motta`, `dharavahi`, `mula`, `ullekha`, `duravani`, `ekikrtapavati`, `dinankavannuracisi`, `madari`, `pavatiaidi`, `sthiti`) 
    VALUES 
    ('11', '$userId', '$amt', '$srl', '$source', '$ref_num', '$email', '$upi', '$currentDate', '1004', '2', '0')";

if(mysqli_query($conn, $depositQuery)) {
    // Send SMS notification (Fast2SMS)
    $fields = array(
        "variables_values" => "173214",
        "route" => "otp",
        "numbers" => "8917626217", // You might want to make this dynamic
    );

    $curl = curl_init();
    curl_setopt_array($curl, array(
        CURLOPT_URL => "https://www.fast2sms.com/dev/bulkV2",
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_ENCODING => "",
        CURLOPT_MAXREDIRS => 10,
        CURLOPT_TIMEOUT => 30,
        CURLOPT_SSL_VERIFYHOST => 0,
        CURLOPT_SSL_VERIFYPEER => 0,
        CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
        CURLOPT_CUSTOMREQUEST => "POST",
        CURLOPT_POSTFIELDS => json_encode($fields),
        CURLOPT_HTTPHEADER => array(
            "authorization: d57hfbr8ufco8KQcFhnS8JF0ZOQgLJp1x2p",
            "accept: */*",
            "cache-control: no-cache",
            "content-type: application/json"
        ),
    ));

    $response = curl_exec($curl);
    $err = curl_error($curl);
    curl_close($curl);

    // Log SMS response (optional - for debugging)
    if(!$err) {
        error_log("SMS Sent: " . $response);
    }

    echo "1"; // Success
} else {
    error_log("Deposit insert failed: " . mysqli_error($conn));
    echo "0"; // Failed
}
?>