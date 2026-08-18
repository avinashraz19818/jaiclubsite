<?php include ("../serive/samparka.php");?>
<?php 
    $amt = isset($_GET['amt']) ? htmlspecialchars($_GET['amt']) : 0;
    $refnum = isset($_GET['refnum']) ? htmlspecialchars($_GET['refnum']) : 0;
    $srl = isset($_GET['srl']) ? htmlspecialchars($_GET['srl']) : 0;

    $res = ['code' => 405, 'message' => 'Illegal access!'];
    
    if (isset($_GET['userId']) && isset($_GET['token'])) {
        $userId = mysqli_real_escape_string($conn, $_GET['userId']);
        $userPhoto = '1';
        
        $numquery = "SELECT mobile, codechorkamukala FROM shonu_subjects WHERE id = $userId";
        $numresult = $conn->query($numquery);
        $numarr = mysqli_fetch_array($numresult);
        
        $userName = '91'.$numarr['mobile'];
        $nickName = $numarr['codechorkamukala'];
        
        $creaquery = "SELECT createdate FROM shonu_subjects WHERE id = $userId";
        $crearesult = $conn->query($creaquery);
        $creaarr = mysqli_fetch_array($crearesult);
        
        $knbdstr = '{"userId":'.$userId.',"userPhoto":"'.$userPhoto.'","userName":'.$userName.',"nickName":"'.$nickName.'","createdate":"'.$creaarr['createdate'].'"}';
        $shonusign = strtoupper(hash('sha256', $knbdstr));
        $token = $_GET['token'];
        
        if($shonusign == $token){
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>Payment Success | CodexHub VIP</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;800&display=swap" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js"></script>
    <style>
        :root {
            --vip-grad: linear-gradient(135deg, #FB8466 0%, #BD5BD4 50%, #53B2FA 100%);
            --bg: #05070a;
            --glass: rgba(255, 255, 255, 0.03);
            --border: rgba(255, 255, 255, 0.1);
        }

        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Poppins', sans-serif; }
        
        body { 
            background: var(--bg); 
            color: #fff; 
            height: 100vh; 
            width: 100vw;
            display: flex; 
            justify-content: center; 
            align-items: center; 
            overflow: hidden;
            background-image: radial-gradient(circle at 50% 50%, #111827 0%, #05070a 100%);
        }

        .full-wrapper {
            width: 100%;
            height: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
        }

        .payment-card {
            background: var(--glass);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            width: 100%;
            max-width: 480px;
            padding: 50px 30px;
            border-radius: 30px;
            text-align: center;
            border: 1px solid var(--border);
            box-shadow: 0 25px 50px rgba(0,0,0,0.5);
            animation: cardPop 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            position: relative;
        }

        @keyframes cardPop {
            from { opacity: 0; transform: scale(0.8); }
            to { opacity: 1; transform: scale(1); }
        }

        /* Animated Success Icon */
        .check-container {
            width: 90px;
            height: 90px;
            background: var(--vip-grad);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 30px;
            box-shadow: 0 0 30px rgba(83, 178, 250, 0.4);
            animation: pulse 2s infinite;
        }

        @keyframes pulse {
            0% { box-shadow: 0 0 0 0 rgba(83, 178, 250, 0.7); }
            70% { box-shadow: 0 0 0 20px rgba(83, 178, 250, 0); }
            100% { box-shadow: 0 0 0 0 rgba(83, 178, 250, 0); }
        }

        .check-container svg { width: 50px; fill: none; stroke: white; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100; stroke-dashoffset: 100; animation: dash 0.8s 0.3s ease-in-out forwards; }
        @keyframes dash { to { stroke-dashoffset: 0; } }

        .title { font-size: 26px; font-weight: 800; margin-bottom: 8px; letter-spacing: 0.5px; }
        .subtitle { color: #9ca3af; font-size: 14px; margin-bottom: 35px; }

        .amount-display {
            font-size: 56px;
            font-weight: 800;
            margin-bottom: 35px;
            background: var(--vip-grad);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            display: inline-block;
        }
        .amount-display::before { content: "₹"; font-size: 28px; vertical-align: middle; margin-right: 5px; }

        .info-grid {
            background: rgba(0,0,0,0.2);
            border-radius: 20px;
            padding: 20px;
            text-align: left;
            border: 1px solid var(--border);
            margin-bottom: 35px;
        }

        .info-row { display: flex; justify-content: space-between; margin-bottom: 15px; font-size: 13px; }
        .info-row:last-child { margin-bottom: 0; }
        .label { color: #6b7280; font-weight: 600; }
        .value { color: #e5e7eb; font-weight: 700; font-family: 'Courier New', monospace; }

        .redirect-text { font-size: 14px; color: #9ca3af; font-weight: 600; }
        #timer-num {
            display: inline-block;
            background: var(--vip-grad);
            width: 30px;
            height: 30px;
            line-height: 30px;
            border-radius: 8px;
            color: #fff;
            margin: 0 5px;
            font-weight: 800;
        }

        /* Bottom Progress Bar */
        .progress-bar-wrap {
            position: absolute;
            bottom: 0;
            left: 0;
            width: 100%;
            height: 6px;
            background: rgba(255,255,255,0.05);
            border-radius: 0 0 30px 30px;
            overflow: hidden;
        }
        .progress-fill {
            height: 100%;
            width: 100%;
            background: var(--vip-grad);
            animation: shrinkBar 3s linear forwards;
        }
        @keyframes shrinkBar { from { width: 100%; } to { width: 0%; } }
    </style>
</head>
<body>

<div class="full-wrapper">
    <div class="payment-card">
        <div class="check-container">
            <svg viewBox="0 0 52 52">
                <path d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
            </svg>
        </div>

        <h1 class="title">Recharge Success!</h1>
        <p class="subtitle">Transaction has been verified successfully.</p>

        <div class="amount-display"><?php echo $amt; ?></div>

        <div class="info-grid">
            <div class="info-row">
                <span class="label">REFERENCE NO</span>
                <span class="value"><?php echo $refnum; ?></span>
            </div>
            <div class="info-row">
                <span class="label">ORDER SERIAL</span>
                <span class="value"><?php echo $srl; ?></span>
            </div>
            <div class="info-row">
                <span class="label">STATUS</span>
                <span class="value" style="color: #10b981;">● SUCCESS</span>
            </div>
        </div>

        <div class="redirect-text">
            Automatic redirect in <span id="timer-num">3</span>s
        </div>

        <div class="progress-bar-wrap">
            <div class="progress-fill"></div>
        </div>
    </div>
</div>

<script>
    // Confetti Effect on Load
    window.onload = function() {
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#FB8466', '#BD5BD4', '#53B2FA']
        });
    };

    var targetUrl = "https://in999.club9.eu.cc/#/wallet/RechargeHistory";
    var count = 3;
    var timerDisplay = document.getElementById('timer-num');

    var countdown = setInterval(function() {
        count--;
        if(count >= 0) timerDisplay.innerText = count;
        if(count <= 0) {
            clearInterval(countdown);
            window.location.href = targetUrl;
        }
    }, 1000);
</script>

</body>
</html>
<?php
        } else {
            echo json_encode(['code' => 10000, 'message' => 'System busy, try again!']);
        }
    } else {
        echo json_encode($res);    
    }
?>