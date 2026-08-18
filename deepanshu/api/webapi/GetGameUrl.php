<?php
// GetGameUrl - Third-party / local games kholne ka URL deta hai.
//
// Frontend POST karta hai: {"gameCode": "...", "vendorCode": "...", ...}
// Aur response.data.url jo milta hai use app internal webview me khol deta hai.
//
// ================================================================
// APNE GAME LINKS YAHAN SET KARO:
// Neeche $GAME_URLS me gameCode => link daal do.
// Agar kisi game ka link nahi hai to DEFAULT_URL khulega.
// ================================================================

include "../../conn.php";
include "../../functions2.php";

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: *');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

date_default_timezone_set("Asia/Kolkata");

// ===================== GAME LINK SETTINGS =====================
// gameCode => jo URL khulna hai (local site ke game ya koi bhi link)
$GAME_URLS = [
    // Aviator (local game - /av/ folder)
    'aviator'  => '/av/index.html',
    'aviator2' => '/av/index.html',
    '800'      => '/av/index.html',
    // Mines - local game100 folder
    '229'      => '/game100/mine.html',
    // Game 121 - local game121 folder
    '121'      => '/game121/index.html',
    // Jet (local jet folder)
    'jet'      => '/jet/index.html',
    // NOTE: cricket / pubg / vortex ke asli games site pe upload nahi hain,
    // isliye abhi ye bhi Aviator kholein ge. Jab inke game files/links mil
    // jayein to yahan unka link daal do, jaise:
    // 'cricket'  => '/cricket/index.html',
    'cricket'  => '/av/index.html',
    'pubg'     => '/av/index.html',
    'vortex'   => '/av/index.html',
];

// Kuch bhi match na ho to ye khulega
$DEFAULT_URL = '/av/index.html';
// =============================================================

$shonubody = file_get_contents("php://input");
$shonupost = json_decode($shonubody, true);
if ($shonupost === null) $shonupost = [];

$gameCode = isset($shonupost['gameCode']) ? trim((string)$shonupost['gameCode'], " ,") : '';
$vendorCode = isset($shonupost['vendorCode']) ? (string)$shonupost['vendorCode'] : '';

$gameLaunchUrl = isset($GAME_URLS[$gameCode]) ? $GAME_URLS[$gameCode] : $DEFAULT_URL;

// Relative link ho to full URL bana do (internal webview ko full path chahiye)
if (strpos($gameLaunchUrl, 'http') !== 0) {
    $scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
    $host = $_SERVER['HTTP_HOST'];
    $gameLaunchUrl = $scheme . '://' . $host . $gameLaunchUrl;
}

echo json_encode([
    'code' => 0,
    'msg'  => 'Game launched successfully',
    'data' => [ 'url' => $gameLaunchUrl ],
]);
exit();
?>
