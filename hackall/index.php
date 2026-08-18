<?php
// ==========================================
//  SERVER SIDE API BYPASS (Backend Logic)
// ==========================================
if (isset($_GET['fetch_data'])) {
    header('Content-Type: application/json');
    header("Access-Control-Allow-Origin: *");

    // Game URLs
    $urls = [
        1 => "https://draw.ar-lottery01.com/WinGo/WinGo_1M.json",
        2 => "https://draw.ar-lottery01.com/WinGo/WinGo_3M.json",
        3 => "https://draw.ar-lottery01.com/WinGo/WinGo_5M.json",
        4 => "https://draw.ar-lottery01.com/WinGo/WinGo_30S.json"
    ];

    $type = isset($_GET['type']) ? intval($_GET['type']) : 1;
    $targetUrl = isset($urls[$type]) ? $urls[$type] : $urls[1];

    // cURL Setup to Bypass Security
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $targetUrl);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
    // Mimic a Real Browser to fool the server
    curl_setopt($ch, CURLOPT_USERAGENT, 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
    
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($httpCode == 200 && $response) {
        echo $response;
    } else {
        echo json_encode(["status" => "error", "message" => "Server Blocked Request", "code" => $httpCode]);
    }
    exit; // Stop here, don't show HTML
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>Wingo Pro - Single File</title>
    <link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;600;700&family=Poppins:wght@400;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --bg: #09090b;
            --card: #18181b;
            --primary: #d4af37; /* Gold */
            --green: #22c55e;
            --red: #ef4444;
            --violet: #a855f7;
            --text: #ffffff;
            --border: #27272a;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Poppins', sans-serif; user-select: none; }
        
        body {
            background-color: #000;
            color: var(--text);
            display: flex;
            justify-content: center;
            min-height: 100vh;
        }

        .main-container {
            width: 100%;
            max-width: 450px;
            background: var(--bg);
            border-left: 1px solid var(--border);
            border-right: 1px solid var(--border);
            padding-bottom: 20px;
            min-height: 100vh;
        }

        /* HEADER */
        header {
            padding: 15px;
            background: rgba(24, 24, 27, 0.95);
            display: flex; justify-content: space-between; align-items: center;
            border-bottom: 1px solid var(--border);
            position: sticky; top: 0; z-index: 50;
        }
        .brand { font-family: 'Chakra Petch'; font-size: 18px; font-weight: 700; color: var(--primary); }
        .status { font-size: 10px; color: var(--green); display: flex; align-items: center; gap: 5px; }
        .dot { width: 8px; height: 8px; background: var(--green); border-radius: 50%; animation: pulse 1.5s infinite; }

        /* TABS */
        .game-tabs {
            display: flex; gap: 8px; padding: 15px;
            overflow-x: auto; background: #000;
        }
        .tab-btn {
            flex: 1; min-width: 80px;
            background: var(--card); border: 1px solid var(--border);
            color: #a1a1aa; padding: 12px; border-radius: 8px;
            font-size: 12px; font-weight: 600; text-align: center;
            cursor: pointer; transition: 0.2s;
        }
        .tab-btn.active {
            background: linear-gradient(135deg, var(--primary), #b8860b);
            color: #000; border: none; font-weight: bold;
        }

        /* DASHBOARD */
        .dashboard {
            margin: 0 15px; padding: 20px;
            background: linear-gradient(145deg, #1c1c1c, #0f0f0f);
            border-radius: 16px; border: 1px solid var(--border);
            text-align: center;
        }

        .period-title { font-size: 11px; color: #71717a; letter-spacing: 1px; text-transform: uppercase; }
        .period-val { font-family: 'Chakra Petch'; font-size: 24px; font-weight: 700; color: #fff; margin: 5px 0 15px; }

        .timer-val {
            font-family: 'Chakra Petch'; font-size: 52px; font-weight: 700;
            background: linear-gradient(180deg, #fff, #aaa);
            -webkit-background-clip: text; -webkit-text-fill-color: transparent;
            line-height: 1;
        }
        
        .market-status { font-size: 12px; margin-top: 10px; font-weight: 500; }

        /* PREDICTION */
        .ai-card {
            margin: 15px; padding: 15px;
            background: rgba(212, 175, 55, 0.05);
            border: 1px solid rgba(212, 175, 55, 0.2);
            border-radius: 12px;
            display: flex; justify-content: space-between; align-items: center;
        }
        .ai-badge {
            padding: 8px 20px; border-radius: 6px;
            font-size: 16px; font-weight: 700; text-transform: uppercase;
        }
        .b-big { background: rgba(255, 160, 0, 0.15); color: #ffa000; border: 1px solid rgba(255, 160, 0, 0.3); }
        .b-small { background: rgba(33, 150, 243, 0.15); color: #2196f3; border: 1px solid rgba(33, 150, 243, 0.3); }
        .b-green { color: var(--green); } .b-red { color: var(--red); }

        /* HISTORY */
        .history-list { margin-top: 20px; border-top: 1px solid var(--border); }
        .h-head {
            display: grid; grid-template-columns: 1.5fr 1fr 1fr 1fr;
            padding: 12px 15px; background: #121212;
            font-size: 11px; color: #71717a; font-weight: 600;
        }
        .h-item {
            display: grid; grid-template-columns: 1.5fr 1fr 1fr 1fr;
            padding: 12px 15px; border-bottom: 1px solid var(--border);
            align-items: center; font-size: 13px;
        }
        .ball {
            width: 26px; height: 26px; border-radius: 50%;
            display: flex; justify-content: center; align-items: center;
            color: #fff; font-size: 12px; font-weight: 700;
        }
        .bg-g { background: var(--green); } .bg-r { background: var(--red); } .bg-v { background: var(--violet); }

        @keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.5; } 100% { opacity: 1; } }

        /* Security */
        #secure-gate {
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: #000; z-index: 1000;
            display: flex; flex-direction: column; justify-content: center; align-items: center;
        }
        .key-field {
            background: #111; border: 1px solid var(--primary); color: var(--primary);
            padding: 12px; width: 220px; text-align: center; border-radius: 8px;
            font-size: 16px; margin-bottom: 15px; outline: none;
        }
    </style>
</head>
<body>

    <div id="secure-gate">
        <h2 style="color:var(--primary); font-family:'Chakra Petch'; margin-bottom:20px;">SYSTEM LOCKED</h2>
        <input type="password" id="accessInput" class="key-field" placeholder="Enter Key">
        <button onclick="verifyKey()" style="background:var(--primary); border:none; padding:10px 40px; font-weight:bold; cursor:pointer; border-radius:20px;">UNLOCK</button>
        <p id="errTxt" style="color:var(--red); font-size:12px; margin-top:10px; display:none;">Invalid Key</p>
    </div>

    <div class="main-container">
        <header>
            <div class="brand"><i class="fas fa-server"></i> WINGO PRO V5</div>
            <div class="status"><div class="dot"></div> SERVER SYNCED</div>
        </header>

        <div class="game-tabs">
            <div class="tab-btn" onclick="loadGame(4)">30 SEC</div>
            <div class="tab-btn active" onclick="loadGame(1)">1 MIN</div>
            <div class="tab-btn" onclick="loadGame(2)">3 MIN</div>
            <div class="tab-btn" onclick="loadGame(3)">5 MIN</div>
        </div>

        <div class="dashboard">
            <div class="period-title">CURRENT PERIOD</div>
            <div class="period-val" id="periodID">Connecting...</div>
            <div class="timer-val" id="timer">00:00</div>
            <div class="market-status" id="mktStatus">Syncing Data...</div>
        </div>

        <div class="ai-card">
            <div>
                <div style="font-size:10px; color:var(--primary); letter-spacing:1px;">AI PREDICTION</div>
                <div style="font-size:9px; color:#52525b;">Next Result Logic</div>
            </div>
            <div style="display:flex; gap:10px;" id="predOutput">
                <span style="color:#52525b; font-size:12px;">WAITING...</span>
            </div>
        </div>

        <div class="history-list">
            <div class="h-head">
                <div>PERIOD</div>
                <div>NUMBER</div>
                <div>BIG/SMALL</div>
                <div>COLOR</div>
            </div>
            <div id="dataRows">
                </div>
        </div>
    </div>

<script>
    // --- CONFIG ---
    const MY_KEY = "deepanshu";
    let activeGame = 1;
    let historyData = [];

    // Init
    window.onload = function() {
        // Clock
        setInterval(updateTimer, 1000); 
    };

    function verifyKey() {
        if(document.getElementById('accessInput').value === MY_KEY) {
            document.getElementById('secure-gate').style.display = 'none';
            loadGame(1);
            setInterval(fetchDataDirectly, 2000); // Poll every 2 seconds
        } else {
            document.getElementById('errTxt').style.display = 'block';
        }
    }

    function loadGame(type) {
        activeGame = type;
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        event.target.classList.add('active');
        
        document.getElementById('dataRows').innerHTML = '<div style="padding:20px; text-align:center; color:#555;">Connecting to Server...</div>';
        fetchDataDirectly(); // Instant fetch
    }

    // --- 1. TIMER LOGIC ---
    function updateTimer() {
        const now = new Date();
        const sec = now.getSeconds();
        const min = now.getMinutes();
        
        let duration = 60;
        if(activeGame === 4) duration = 30;
        if(activeGame === 2) duration = 180;
        if(activeGame === 3) duration = 300;

        let totalSeconds = (min * 60) + sec;
        let remaining = duration - (totalSeconds % duration);

        let m = Math.floor(remaining / 60);
        let s = remaining % 60;
        
        const timeStr = activeGame === 4 
            ? `00:${String(remaining).padStart(2,'0')}` 
            : `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;

        const timerEl = document.getElementById('timer');
        const statusEl = document.getElementById('mktStatus');
        
        timerEl.innerText = timeStr;

        if(remaining <= 5) {
            timerEl.style.webkitTextFillColor = "var(--red)";
            statusEl.innerText = "⚠️ STOP BETTING - RESULT PENDING";
            statusEl.style.color = "var(--red)";
            document.getElementById('predOutput').innerHTML = "<span class='ai-badge' style='background:#222; color:#555; border:1px solid #333;'>LOCKED</span>";
        } else {
            timerEl.style.webkitTextFillColor = "transparent";
            statusEl.innerText = "MARKET OPEN";
            statusEl.style.color = "var(--green)";
            if(historyData.length > 0) renderPrediction();
        }
    }

    // --- 2. DATA FETCH (HYBRID MODE) ---
    async function fetchDataDirectly() {
        try {
            // This requests THIS same file but adds ?fetch_data=1
            // This triggers the PHP code at the top to run on the server
            const response = await fetch(`?fetch_data=1&type=${activeGame}`);
            const json = await response.json();
            
            if(json.data && json.data.list) {
                historyData = json.data.list;
                updateTable(historyData);
            }
        } catch(err) {
            console.log("Sync Error: ", err);
        }
    }

    function updateTable(list) {
        if(!list || list.length === 0) return;

        // Sync Period ID (Last + 1)
        const latestIssue = BigInt(list[0].issueNumber);
        const nextIssue = latestIssue + 1n;
        document.getElementById('periodID').innerText = nextIssue.toString();

        const table = document.getElementById('dataRows');
        table.innerHTML = "";

        list.slice(0, 15).forEach(row => {
            const num = parseInt(row.number);
            const size = num >= 5 ? "Big" : "Small";
            const shortPeriod = String(row.issueNumber).slice(-5);

            let ballClass = "bg-r"; 
            if([1,3,7,9].includes(num)) ballClass = "bg-g"; 
            if(num === 0 || num === 5) ballClass = "bg-v"; 

            const html = `
                <div class="h-item">
                    <div style="font-family:'Chakra Petch'; color:#fff;">${shortPeriod}</div>
                    <div><div class="ball ${ballClass}">${num}</div></div>
                    <div style="font-weight:700; color:${size==='Big'?'#ffa000':'#2196f3'}">${size}</div>
                    <div style="font-size:10px; color:#52525b;">${num%2==0?'RED':'GREEN'}</div>
                </div>
            `;
            table.innerHTML += html;
        });
    }

    function renderPrediction() {
        if(!historyData[0]) return;
        const last = historyData[0];
        const lastNum = parseInt(last.number);
        const lastSize = lastNum >= 5 ? "Big" : "Small";
        
        let predSize = lastSize === "Big" ? "Small" : "Big";
        let predColor = predSize === "Big" ? "Green" : "Red";

        const html = `
            <span class="ai-badge ${predSize==='Big'?'b-big':'b-small'}">${predSize}</span>
            <span class="ai-badge ${predColor==='Green'?'b-green':'b-red'}" style="font-size:12px;">${predColor}</span>
        `;
        document.getElementById('predOutput').innerHTML = html;
    }

</script>
</body>
</html>