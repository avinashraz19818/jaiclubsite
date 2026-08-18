<?php
// api/conn.php
$servername = "localhost";
$username = "club532583_yaarwin"; // अपना DB यूजरनेम डालें
$password = "club532583_yaarwin"; // अपना DB पासवर्ड डालें
$dbname = "club532583_yaarwin";   // अपना DB नाम डालें

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) { die(json_encode(["status" => "error", "message" => "DB Fail"])); }
?>