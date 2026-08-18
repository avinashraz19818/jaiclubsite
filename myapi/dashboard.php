<?php
// ==========================================
// MYAPI - Game Dashboard
// Shows all games with live data
// ==========================================
require_once __DIR__ . '/config.php';

$pdo = getDB();
if (!$pdo) {
    die("Database connection failed");
}

// All game variants
$games = [
    'WinGo_1M'   => ['name' => 'WinGo 1 Min', 'type' => 'WinGo', 'variant' => '1M', 'interval' => 60],
    'WinGo_3M'   => ['name' => 'WinGo 3 Min', 'type' => 'WinGo', 'variant' => '3M', 'interval' => 180],
    'WinGo_5M'   => ['name' => 'WinGo 5 Min', 'type' => 'WinGo', 'variant' => '5M', 'interval' => 300],
    'WinGo_30S'  => ['name' => 'WinGo 30 Sec', 'type' => 'WinGo', 'variant' => '30S', 'interval' => 30],
    'K3_1M'      => ['name' => 'K3 1 Min', 'type' => 'K3', 'variant' => '1M', 'interval' => 60],
    'K3_3M'      => ['name' => 'K3 3 Min', 'type' => 'K3', 'variant' => '3M', 'interval' => 180],
    'K3_5M'      => ['name' => 'K3 5 Min', 'type' => 'K3', 'variant' => '5M', 'interval' => 300],
    'K3_10M'     => ['name' => 'K3 10 Min', 'type' => 'K3', 'variant' => '10M', 'interval' => 600],
    '5D_1M'      => ['name' => '5D 1 Min', 'type' => '5D', 'variant' => '1M', 'interval' => 60],
    '5D_3M'      => ['name' => '5D 3 Min', 'type' => '5D', 'variant' => '3M', 'interval' => 180],
    '5D_5M'      => ['name' => '5D 5 Min', 'type' => '5D', 'variant' => '5M', 'interval' => 300],
    '5D_10M'     => ['name' => '5D 10 Min', 'type' => '5D', 'variant' => '10M', 'interval' => 600],
    'TRX_1M'     => ['name' => 'TRX 1 Min', 'type' => 'TRX', 'variant' => '1M', 'interval' => 60],
    'TRX_3M'     => ['name' => 'TRX 3 Min', 'type' => 'TRX', 'variant' => '3M', 'interval' => 180],
    'TRX_5M'     => ['name' => 'TRX 5 Min', 'type' => 'TRX', 'variant' => '5M', 'interval' => 300],
    'TRX_10M'    => ['name' => 'TRX 10 Min', 'type' => 'TRX', 'variant' => '10M', 'interval' => 600],
];

$selectedGame = $_GET['game'] ?? 'WinGo_30S';
$gameInfo = $games[$selectedGame] ?? $games['WinGo_30S'];

// Get current period
function getCurrentPeriod($pdo, $game, $variant, $GAME_CONFIG) {
    $config = $GAME_CONFIG[$game][$variant];
    $suffix = $config['table_suffix'];
    $table = 'gelluonduhogu' . $suffix;
    
    $stmt = $pdo->query("SELECT atadaaidi, dinankavannuracisi FROM `$table` ORDER BY kramasankhye DESC LIMIT 1");
    $row = $stmt->fetch();
    
    if ($row) {
        return $row;
    }
    
    // Generate if empty
    $prefix = date('Ymd');
    $gameCode = $game === 'WinGo' ? '05' : ($game === 'K3' ? '03' : ($game === '5D' ? '04' : '06'));
    $secondsInDay = time() % 86400;
    $sequence = intval($secondsInDay / $config['interval']) + 1;
    
    $periodId = $prefix . $gameCode . str_pad($sequence, 4, '0', STR_PAD_LEFT);
    $now = date('Y-m-d H:i:s');
    
    $pdo->exec("INSERT INTO `$table` (`atadaaidi`, `dinankavannuracisi`) VALUES ('$periodId', '$now')");
    
    return ['atadaaidi' => $periodId, 'dinankavannuracisi' => $now];
}

// Get recent results
function getRecentResults($pdo, $game, $variant, $limit = 20) {
    global $GAME_CONFIG;
    $config = $GAME_CONFIG[$game][$variant];
    $suffix = $config['table_suffix'];
    $table = 'gellaluhogiondu_phalitansa' . $suffix;
    
    $stmt = $pdo->prepare("SELECT kalaparichaya AS issueNumber, phalitansa AS number, banna AS colour FROM `$table` ORDER BY kramasankhye DESC LIMIT :limit");
    $stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
    $stmt->execute();
    return $stmt->fetchAll();
}

// Get game data
$period = getCurrentPeriod($pdo, $gameInfo['type'], $gameInfo['variant'], $GAME_CONFIG);
$results = getRecentResults($pdo, $gameInfo['type'], $gameInfo['variant'], 20);

// Calculate countdown
$interval = $gameInfo['interval'];
$startTime = strtotime($period['dinankavannuracisi']);
$endTime = $startTime + $interval;
$now = time();
$remaining = max(0, $endTime - $now);
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MYAPI Game Dashboard</title>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', sans-serif; }
        body { background: #0f0f0f; color: #fff; min-height: 100vh; padding: 20px; }
        .container { max-width: 1200px; margin: 0 auto; }
        h1 { color: #d4af37; margin-bottom: 20px; font-size: 28px; }
        
        /* Game Selector */
        .game-selector { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 30px; }
        .game-btn { 
            padding: 12px 20px; background: #1a1a1a; border: 1px solid #333; 
            color: #aaa; border-radius: 8px; cursor: pointer; transition: all 0.2s;
            font-size: 14px; font-weight: 600;
        }
        .game-btn:hover { border-color: #d4af37; color: #d4af37; }
        .game-btn.active { background: linear-gradient(135deg, #d4af37, #b8860b); border-color: #d4af37; color: #000; }
        .game-btn.wingo { border-left: 3px solid #d4af37; }
        .game-btn.k3 { border-left: 3px solid #22c55e; }
        .game-btn.d5 { border-left: 3px solid #3b82f6; }
        .game-btn.trx { border-left: 3px solid #a855f7; }
        
        /* Dashboard Grid */
        .dashboard { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        @media (max-width: 900px) { .dashboard { grid-template-columns: 1fr; } }
        
        /* Card */
        .card { background: #1a1a1a; border: 1px solid #333; border-radius: 12px; padding: 20px; }
        .card h2 { color: #d4af37; margin-bottom: 15px; font-size: 18px; display: flex; align-items: center; gap: 10px; }
        .badge { font-size: 11px; padding: 2px 8px; border-radius: 4px; font-weight: 600; }
        .badge.live { background: #22c55e; color: #000; animation: pulse 1.5s infinite; }
        .badge.waiting { background: #ef4444; color: #fff; }
        
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
        
        /* Countdown */
        .countdown { font-family: 'Courier New', monospace; font-size: 48px; font-weight: 700; color: #d4af37; text-align: center; margin: 20px 0; }
        .countdown.warning { color: #ef4444; }
        .period-info { text-align: center; color: #888; font-size: 14px; margin-bottom: 20px; }
        .period-id { font-family: monospace; color: #fff; font-size: 18px; font-weight: 600; }
        
        /* Results Table */
        .results-table { width: 100%; border-collapse: collapse; }
        .results-table th, .results-table td { padding: 12px; text-align: center; border-bottom: 1px solid #333; }
        .results-table th { color: #888; font-weight: 600; font-size: 13px; text-transform: uppercase; }
        .results-table tr:hover { background: #222; }
        .ball { 
            display: inline-block; width: 36px; height: 36px; border-radius: 50%; 
            line-height: 36px; font-weight: 700; font-size: 14px; color: #fff;
        }
        .ball.green { background: #22c55e; }
        .ball.red { background: #ef4444; }
        .ball.violet { background: linear-gradient(135deg, #a855f7, #d4af37); }
        .color-badge { 
            font-size: 11px; padding: 4px 10px; border-radius: 20px; 
            font-weight: 600; text-transform: uppercase;
        }
        .color-badge.green { background: rgba(34, 197, 94, 0.2); color: #22c55e; }
        .color-badge.red { background: rgba(239, 68, 68, 0.2); color: #ef4444; }
        .color-badge.violet { background: rgba(168, 85, 247, 0.2); color: #a855f7; }
        
        /* API Endpoints */
        .endpoints { font-size: 12px; color: #666; margin-top: 20px; }
        .endpoint { font-family: monospace; background: #000; padding: 8px 12px; border-radius: 6px; display: block; margin: 8px 0; color: #22c55e; }
        
        /* Stats */
        .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; margin-bottom: 20px; }
        .stat { background: #1a1a1a; border: 1px solid #333; border-radius: 8px; padding: 15px; text-align: center; }
        .stat-value { font-size: 28px; font-weight: 700; color: #d4af37; }
        .stat-label { color: #888; font-size: 12px; margin-top: 5px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🎮 MYAPI Game Dashboard</h1>
        
        <!-- Game Selector -->
        <div class="game-selector">
            <?php foreach ($games as $key => $g): 
                $class = '';
                if (strpos($key, 'WinGo') === 0) $class = 'wingo';
                elseif (strpos($key, 'K3') === 0) $class = 'k3';
                elseif (strpos($key, '5D') === 0) $class = 'd5';
                elseif (strpos($key, 'TRX') === 0) $class = 'trx';
            ?>
                <a href="?game=<?= $key ?>" class="game-btn <?= $class ?> <?= $key === $selectedGame ? 'active' : '' ?>">
                    <?= $g['name'] ?>
                </a>
            <?php endforeach; ?>
        </div>
        
        <!-- Current Game Dashboard -->
        <div class="dashboard">
            <!-- Left: Current Period & Countdown -->
            <div class="card">
                <h2>📊 <?= $gameInfo['name'] ?> <span class="badge <?= $remaining > 0 ? 'live' : 'waiting' ?>"><?= $remaining > 0 ? 'LIVE' : 'WAITING' ?></span></h2>
                
                <div class="period-info">
                    <div>Current Period</div>
                    <div class="period-id"><?= $period['atadaaidi'] ?></div>
                    <div>Started: <?= date('H:i:s', strtotime($period['dinankavannuracisi'])) ?></div>
                </div>
                
                <div class="countdown <?= $remaining <= 10 ? 'warning' : '' ?>" id="countdown">
                    <?= sprintf('%02d:%02d', intdiv($remaining, 60), $remaining % 60) ?>
                </div>
                
                <div class="period-info">
                    Interval: <?= $gameInfo['interval'] ?>s | Next in: <span id="nextIn"><?= $remaining ?></span>s
                </div>
                
                <div class="endpoints">
                    <strong>API Endpoints:</strong>
                    <span class="endpoint">GET /<?= $selectedGame ?>/GetLongDragon.json</span>
                    <span class="endpoint">GET /<?= $selectedGame ?>/GetGameIssue.json</span>
                    <span class="endpoint">GET /<?= $selectedGame ?>/GetHistoryIssuePage.json?pageNo=1&pageSize=20</span>
                    <span class="endpoint">POST /Lottery/GetLongDragon {"gameCode":"<?= $selectedGame ?>"}</span>
                </div>
            </div>
            
            <!-- Right: Stats -->
            <div class="card">
                <h2>📈 Quick Stats</h2>
                <div class="stats">
                    <div class="stat">
                        <div class="stat-value"><?= count($results) ?></div>
                        <div class="stat-label">Recent Results</div>
                    </div>
                    <div class="stat">
                        <div class="stat-value"><?= $gameInfo['interval'] ?>s</div>
                        <div class="stat-label">Interval</div>
                    </div>
                    <div class="stat">
                        <div class="stat-value" id="bigCount">-</div>
                        <div class="stat-label">Big (≥5)</div>
                    </div>
                    <div class="stat">
                        <div class="stat-value" id="smallCount">-</div>
                        <div class="stat-label">Small (<5)</div>
                    </div>
                </div>
                
                <h2 style="margin-top: 20px;">🎯 Last 20 Results</h2>
                <table class="results-table" id="resultsTable">
                    <thead>
                        <tr>
                            <th>Issue</th>
                            <th>Number</th>
                            <th>Big/Small</th>
                            <th>Color</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php 
                        $big = 0; $small = 0;
                        foreach ($results as $r): 
                            $num = (int)$r['number'];
                            $isBig = $num >= 5;
                            $isBig ? $big++ : $small++;
                            $colorClass = strtolower($r['colour']);
                        ?>
                        <tr>
                            <td style="font-family: monospace;"><?= substr($r['issueNumber'], -6) ?></td>
                            <td><span class="ball <?= $colorClass ?>"><?= $num ?></span></td>
                            <td><strong><?= $isBig ? 'BIG' : 'SMALL' ?></strong></td>
                            <td><span class="color-badge <?= $colorClass ?>"><?= ucfirst($colorClass) ?></span></td>
                        </tr>
                        <?php endforeach; ?>
                        <?php if (empty($results)): ?>
                        <tr><td colspan="4" style="color: #666;">No results yet</td></tr>
                        <?php endif; ?>
                    </tbody>
                </table>
            </div>
        </div>
    </div>

    <script>
        // Countdown timer
        let remaining = <?= $remaining ?>;
        const interval = <?= $gameInfo['interval'] ?>;
        const countdownEl = document.getElementById('countdown');
        const nextInEl = document.getElementById('nextIn');
        
        function updateCountdown() {
            if (remaining > 0) {
                remaining--;
                const m = String(Math.floor(remaining / 60)).padStart(2, '0');
                const s = String(remaining % 60).padStart(2, '0');
                countdownEl.textContent = `${m}:${s}`;
                nextInEl.textContent = remaining;
                countdownEl.classList.toggle('warning', remaining <= 10);
            } else {
                // Period ended, refresh data
                location.reload();
            }
        }
        setInterval(updateCountdown, 1000);
        
        // Calculate stats
        const rows = document.querySelectorAll('#resultsTable tbody tr');
        let big = 0, small = 0;
        rows.forEach(row => {
            const text = row.cells[2].textContent.trim();
            if (text === 'BIG') big++; else small++;
        });
        document.getElementById('bigCount').textContent = big;
        document.getElementById('smallCount').textContent = small;
    </script>
</body>
</html>