<?php
// wingo_common.php - WinGo ke liye common helper functions.
// GameBetting.php / GetMyEmerdList.php / GetWinTheLotteryResult.php ye use karte hain.
//
// NOTE: $PERIOD_LAG har caller file me alag se set hota hai (sab me same rakhna).
// Ye functions sirf logic provide karte hain; koi bhi error bahar nahi fenka
// jayega - har jagah try/catch hai taki "server error" kabhi na dikhe.

if (!function_exists('wingo_cfg')) {

    // typeId => [bet table, interval seconds, issue slot digit, draw file, label]
    function wingo_cfg($typeId) {
        $cfg = [
            30 => ['bajikattuttate_30',   30,  5, 'WinGo_30S', 'WinGo 30 Sec'],
            1  => ['bajikattuttate',      60,  1, 'WinGo_1M',  'WinGo 1 Min'],
            2  => ['bajikattuttate_drei', 180, 2, 'WinGo_3M',  'WinGo 3 Min'],
            3  => ['bajikattuttate_funf', 300, 3, 'WinGo_5M',  'WinGo 5 Min'],
        ];
        return isset($cfg[intval($typeId)]) ? $cfg[intval($typeId)] : null;
    }

    // slot digit => typeId
    function wingo_typeid_from_slot($slotDigit) {
        $map = ['5' => 30, '1' => 1, '2' => 2, '3' => 3];
        $slotDigit = strval($slotDigit);
        return isset($map[$slotDigit]) ? $map[$slotDigit] : null;
    }

    // Abhi site pe jo period chal raha hai (display = real - lag) uska issue number
    function wingo_display_issue($typeId, $lag) {
        $c = wingo_cfg($typeId);
        if (!$c) return null;
        list($table, $interval, $slot, $file, $name) = $c;
        $utcNow = new DateTime('now', new DateTimeZone('UTC'));
        $utcMidnight = clone $utcNow;
        $utcMidnight->setTime(0, 0, 0);
        $secs = $utcNow->getTimestamp() - $utcMidnight->getTimestamp();
        $realIndex = intdiv($secs, $interval) + 1;
        $displayIndex = $realIndex - $lag;
        if ($displayIndex < 1) $displayIndex = 1;
        $displayStartTs = $utcMidnight->getTimestamp() + ($displayIndex - 1) * $interval;
        $displayStart = new DateTime('@' . $displayStartTs);
        $displayStart->setTimezone(new DateTimeZone('Asia/Kolkata'));
        return $displayStart->format('Ymd') . '1000' . $slot . str_pad($displayIndex, 4, '0', STR_PAD_LEFT);
    }

    // Result history (site ke public rule ke hisaab se: sabse naye $lag results hidden)
    // Return: [issueNumber => number]
    function wingo_published_results($file, $lag) {
        static $cache = [];
        $key = $file . '_' . $lag;
        if (isset($cache[$key])) return $cache[$key];
        $map = [];
        try {
            $url = "https://draw.ar-lottery06.com/WinGo/" . $file . "/GetHistoryIssuePage.json?ts=" . time();
            $ch = curl_init();
            curl_setopt($ch, CURLOPT_URL, $url);
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
            curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
            curl_setopt($ch, CURLOPT_USERAGENT, 'Mozilla/5.0');
            curl_setopt($ch, CURLOPT_TIMEOUT, 10);
            $resp = curl_exec($ch);
            $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
            curl_close($ch);
            if ($code == 200 && $resp) {
                $j = json_decode($resp, true);
                if (isset($j['data']['list']) && is_array($j['data']['list'])) {
                    foreach (array_slice($j['data']['list'], intval($lag)) as $it) {
                        if (isset($it['issueNumber'])) $map[strval($it['issueNumber'])] = intval($it['number']);
                    }
                }
            }
        } catch (\Throwable $e) {
            error_log("wingo_published_results: " . $e->getMessage());
        }
        $cache[$key] = $map;
        return $map;
    }

    // Jeetne par multiplier, haarne par 0
    function wingo_win_multiplier($gameType, $sel, $num) {
        $gameType = intval($gameType);
        $sel = intval($sel);
        $num = intval($num);
        if ($gameType === 0) {
            if ($sel === 11) { if ($num === 5) return 1.5; return ($num % 2 === 1) ? 2 : 0; }   // green
            if ($sel === 10) { if ($num === 0) return 1.5; return ($num % 2 === 0 && $num !== 0) ? 2 : 0; } // red
            if ($sel === 12) { return ($num === 0 || $num === 5) ? 4.5 : 0; }                  // violet
        }
        if ($gameType === 1) return ($sel === $num) ? 9 : 0;                                   // number
        if ($gameType === 2) {
            if ($sel === 13) return ($num >= 5) ? 2 : 0;   // big
            if ($sel === 14) return ($num <= 4) ? 2 : 0;   // small
        }
        return 0;
    }

    // selectType => display text (frontend row icon isi text se banata hai).
    // DHYAN: CSS classes lowercase hain (-big, -small, -red, -green, -violet),
    // isliye yahan bhi lowercase hi bhejna hai - warna icon bada + bina
    // background ke dikhta hai.
    function wingo_select_label($gameType, $sel) {
        $gameType = intval($gameType);
        $sel = intval($sel);
        if ($gameType === 0) { $m = [10 => 'red', 11 => 'green', 12 => 'violet']; return isset($m[$sel]) ? $m[$sel] : strval($sel); }
        if ($gameType === 2) { $m = [13 => 'big', 14 => 'small']; return isset($m[$sel]) ? $m[$sel] : strval($sel); }
        return strval($sel); // number 0-9
    }

    // Bet table ensure (na ho to bana do). 'win' column bhi isme shamil hai.
    function wingo_ensure_table($conn, $table) {
        try {
            $conn->query("CREATE TABLE IF NOT EXISTS `" . $table . "` (
              `atadaaidi` INT(11) NOT NULL AUTO_INCREMENT,
              `byabaharkarta` INT(11) NOT NULL,
              `kalaparichaya` VARCHAR(50) NOT NULL,
              `prakar` VARCHAR(50) NOT NULL,
              `ojana` VARCHAR(255) NOT NULL,
              `menge` DOUBLE NOT NULL DEFAULT 0,
              `wettanzahl` INT(11) NOT NULL DEFAULT 1,
              `ketebida` DOUBLE NOT NULL DEFAULT 0,
              `phalaphala` VARCHAR(50) NOT NULL DEFAULT 'perte',
              `sesabida` DOUBLE NOT NULL DEFAULT 0,
              `win` DOUBLE NOT NULL DEFAULT 0,
              `tiarikala` DATETIME NOT NULL,
              PRIMARY KEY (`atadaaidi`),
              KEY `byabaharkarta` (`byabaharkarta`),
              KEY `kalaparichaya` (`kalaparichaya`)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
        } catch (\Throwable $e) {
            error_log("wingo_ensure_table($table): " . $e->getMessage());
        }
    }

    // Purani table me 'win' column na ho to add karo; permission na mile to bhi
    // koi 500 nahi - sab try/catch me hai.
    function wingo_ensure_win_column($conn, $table) {
        static $done = [];
        if (isset($done[$table])) return;
        $done[$table] = true;
        try {
            $chk = $conn->query("SHOW COLUMNS FROM `" . $table . "` LIKE 'win'");
            if ($chk && mysqli_num_rows($chk) == 0) {
                $conn->query("ALTER TABLE `" . $table . "` ADD COLUMN `win` DOUBLE NOT NULL DEFAULT 0");
            }
        } catch (\Throwable $e) {
            error_log("wingo_ensure_win_column($table): " . $e->getMessage());
        }
    }

    function wingo_has_win_column($conn, $table) {
        try {
            $chk = $conn->query("SHOW COLUMNS FROM `" . $table . "` LIKE 'win'");
            return ($chk && mysqli_num_rows($chk) > 0);
        } catch (\Throwable $e) {
            return false;
        }
    }

    // User ki ek issue ki pending bets settle karo. Result number DB se pehle se
    // pata hona chahiye. Return: ['hadBets'=>bool, 'winAmount'=>float]
    function wingo_settle_issue($conn, $table, $uid, $issue, $num) {
        $uid = intval($uid);
        $out = ['hadBets' => false, 'winAmount' => 0.0];
        $hasWinCol = wingo_has_win_column($conn, $table);
        try {
            $q = $conn->query("SELECT * FROM `" . $table . "` WHERE byabaharkarta = " . $uid . " AND kalaparichaya = '" . mysqli_real_escape_string($conn, $issue) . "'");
            if (!$q) return $out;
            while ($bet = mysqli_fetch_assoc($q)) {
                $out['hadBets'] = true;
                $multi = wingo_win_multiplier($bet['prakar'], $bet['ojana'], $num);
                $betWin = round(floatval($bet['sesabida']) * $multi, 2);
                $out['winAmount'] += $betWin;
                if ($bet['phalaphala'] === 'perte') {
                    try {
                        if ($multi > 0) {
                            $winSet = $hasWinCol ? ", win = '" . $betWin . "'" : "";
                            $conn->query("UPDATE `" . $table . "` SET phalaphala = 'win'" . $winSet . " WHERE atadaaidi = " . intval($bet['atadaaidi']));
                            $conn->query("UPDATE shonu_kaichila SET motta = motta + " . $betWin . " WHERE balakedara = " . $uid);
                        } else {
                            $winSet = $hasWinCol ? ", win = 0" : "";
                            $conn->query("UPDATE `" . $table . "` SET phalaphala = 'loss'" . $winSet . " WHERE atadaaidi = " . intval($bet['atadaaidi']));
                        }
                    } catch (\Throwable $e) {
                        error_log("wingo_settle_issue update: " . $e->getMessage());
                    }
                }
            }
        } catch (\Throwable $e) {
            error_log("wingo_settle_issue: " . $e->getMessage());
        }
        return $out;
    }
}
?>
