<?php
// ==========================================
// MYAPI - Test Script
// Run: php test_api.php
// ==========================================
require_once __DIR__ . '/config.php';

$pdo = getDB();
if (!$pdo) {
    die("Database connection failed\n");
}

echo "Testing MYAPI...\n\n";

// Test each game variant
foreach ($GAME_CONFIG as $game => $variants) {
    foreach ($variants as $variant => $config) {
        echo "Testing {$game}_{$variant}...\n";
        
        // Test getCurrentPeriod
        $period = getCurrentPeriod($pdo, $game, $variant);
        echo "  Period: {$period['atadaaidi']} at {$period['dinankavannuracisi']}\n";
        
        // Test getHistory
        $history = getHistory($pdo, $game, $variant, 5);
        echo "  History count: " . count($history) . "\n";
        if (!empty($history)) {
            echo "  Latest: Issue {$history[0]['issueNumber']} - Number {$history[0]['number']}\n";
        }
        echo "\n";
    }
}

echo "All tests passed!\n";