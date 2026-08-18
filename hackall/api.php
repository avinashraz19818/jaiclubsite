<?php
// api.php - Server Side Proxy
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

// Configuration
$BASE_URL = "https://draw.ar-lottery01.com/WinGo";
$FILES = [
    1 => "WinGo_1M.json",
    2 => "WinGo_3M.json",
    3 => "WinGo_5M.json",
    4 => "WinGo_30S.json"
];

// Get Type from URL (default to 1 Min)
$type = isset($_GET['type']) ? intval($_GET['type']) : 1;

if (!isset($FILES[$type])) {
    echo json_encode(["error" => "Invalid type"]);
    exit;
}

$url = $BASE_URL . "/" . $FILES[$type];

// Use cURL to fetch data (Bypasses Browser CORS/403)
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false); // Handle SSL issues
// Fake a browser User-Agent to avoid blocking
curl_setopt($ch, CURLOPT_USERAGENT, 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($httpCode == 200 && $response) {
    echo $response;
} else {
    // If fail, return empty structure
    echo json_encode(["data" => ["list" => []], "status" => "error", "code" => $httpCode]);
}
?>