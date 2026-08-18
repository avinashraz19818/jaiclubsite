<?php
define('DB_SERVER', 'localhost');
define('DB_USERNAME', 'club532583_yaarwin');
define('DB_PASSWORD', 'club532583_yaarwin');
define('DB_NAME', 'club532583_yaarwin');

function getDBConnection() {
    $conn = new mysqli(DB_SERVER, DB_USERNAME, DB_PASSWORD, DB_NAME);

    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }
    return $conn;
}
?>
