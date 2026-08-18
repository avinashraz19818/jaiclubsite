<?php
// ==========================================
// MYAPI - Static JSON Generator
// Run this via cron every 30 seconds to generate static JSON files
// Usage: php generate_json.php
// ==========================================
require_once __DIR__ . '/config.php';

$pdo = getDB();
if (!$pdo) {
    die("Database connection failed\n");
}

$outputDir = __DIR__ . '/json_output';
if (!is_dir($outputDir)) {
    mkdir($outputDir, 0755, true);
}

foreach ($GAME_CONFIG as $game => $variants) {
    foreach ($variants as $variant => $config) {
        $lotteryCode = $config['lottery_code'];
        $interval = $config['interval'];
        
        // Get current period
        $period = getCurrentPeriod($pdo, $game, $variant);
        $startTime = $period['dinankavannuracisi'];
        $endTime = date('Y-m-d H:i:s', strtotime("+{$interval} seconds", strtotime($startTime)));
        
        // Get history
        $history = getHistory($pdo, $game, $variant, 50);
        
        // Build response matching external API format
        $response = [
            'code' => 0,
            'msg' => 'Succeed',
            'msgCode' => 0,
            'serviceNowTime' => date('Y-m-d H:i:s'),
            'data' => [
                'list' => $history,
                'current' => [
                    'issueNumber' => $period['atadaaidi'],
                    'startTime' => $startTime,
                    'endTime' => $endTime,
                ],
                'intervalMinute' => $interval / 60,
                'state' => 1,
            ],
        ];
        
        // Save JSON file
        $filename = $outputDir . '/' . $lotteryCode . '.json';
        file_put_contents($filename, json_encode($response, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
        
        echo "Generated: {$filename}\n";
    }
}

echo "Done! Generated " . count($GAME_CONFIG) * 4 . " JSON files in {$outputDir}\n";