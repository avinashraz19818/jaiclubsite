<?php
include("../serive/samparka.php");
session_start();

$ramt = isset($_GET['amount']) ? htmlspecialchars(mysqli_real_escape_string($conn, $_GET['amount'])) : "500.00";
$uid = isset($_GET['uid']) ? htmlspecialchars(mysqli_real_escape_string($conn, $_GET['uid'])) : '1';

if (strpos($ramt, '.') === false) { $ramt = $ramt . '.00'; }
$serial = 'P' . date("Ymd") . time() . rand(1000, 9999);

// UPI Logic
$s_upi = "SELECT maulya FROM deyya WHERE sthiti='1' ORDER BY RAND() LIMIT 1";
$r_upi = mysqli_query($conn, $s_upi);
$f_upi = mysqli_fetch_array($r_upi);
$upi_id = $f_upi ? $f_upi['maulya'] : 'merchant@upi';

// Masking
$upi_parts = explode('@', $upi_id);
$masked_upi = substr($upi_parts[0], 0, 3) . '***' . substr($upi_parts[0], -2) . '@' . ($upi_parts[1] ?? 'upi');

$qrData = "upi://pay?pa=" . urlencode($upi_id) . "&pn=Merchant&am=" . $ramt . "&cu=INR";
$qr_code_image = "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=" . urlencode($qrData);
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>ArUpiPay VIP - Premium</title>
    <style>
        :root {
            --bg: #080c14;
            --card: #121826;
            --accent: #4facfe;
            --vip-grad: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            --neon-blue: #00f2fe;
            --neon-purple: #ae37ff;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Segoe UI', Roboto, sans-serif; -webkit-tap-highlight-color: transparent; }
        
        body { background: var(--bg); color: #fff; display: flex; justify-content: center; min-height: 100vh; overflow-x: hidden; }

        .app-container { width: 100%; max-width: 500px; background: var(--bg); min-height: 100vh; display: flex; flex-direction: column; animation: fadeIn 0.8s ease-out; }

        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

        /* Header */
        .header { display: flex; justify-content: space-between; align-items: center; padding: 18px; background: rgba(18, 24, 38, 0.95); backdrop-filter: blur(10px); border-bottom: 1px solid rgba(255,255,255,0.05); position: sticky; top: 0; z-index: 100; }
        .back-btn { font-size: 22px; color: var(--accent); cursor: pointer; transition: 0.3s; }
        .back-btn:hover { transform: translateX(-3px); }
        .support-btn { background: var(--vip-grad); color: #fff; padding: 8px 18px; border-radius: 50px; font-size: 12px; font-weight: 800; text-decoration: none; box-shadow: 0 4px 15px rgba(118, 75, 162, 0.4); transition: 0.3s; }
        .support-btn:active { transform: scale(0.9); }

        /* Amount Section */
        .amount-card { background: var(--card); margin: 20px 15px; padding: 30px 20px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.08); display: flex; justify-content: space-between; align-items: center; position: relative; overflow: hidden; }
        .amount-card::before { content: ''; position: absolute; top: 0; left: 0; width: 4px; height: 100%; background: var(--vip-grad); }
        .amount-label { color: #8b949e; font-size: 11px; margin-bottom: 5px; letter-spacing: 1px; }
        .amount-val { font-size: 32px; font-weight: 800; display: flex; align-items: center; gap: 10px; color: #fff; }
        .timer-box { text-align: right; }
        .timer-val { font-size: 20px; font-weight: bold; color: #ff4d4d; text-shadow: 0 0 10px rgba(255,77,77,0.3); }

        /* Method Cards */
        .section-title { font-size: 12px; color: #8b949e; padding: 10px 20px; text-transform: uppercase; font-weight: 700; letter-spacing: 1px; }
        .grid-pay { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; padding: 5px 15px 20px; }
        .pay-item { background: var(--card); border: 1px solid rgba(255,255,255,0.05); padding: 22px; border-radius: 18px; text-align: center; transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); cursor: pointer; }
        .pay-item:hover { border-color: var(--accent); transform: translateY(-5px); background: #1c2536; }
        .pay-item img { height: 40px; margin-bottom: 12px; filter: drop-shadow(0 5px 10px rgba(0,0,0,0.3)); }
        .pay-item p { font-size: 14px; font-weight: 700; }

        /* QR Section */
        .qr-card { background: var(--card); margin: 0 15px 20px; padding: 30px; border-radius: 24px; text-align: center; border: 1px solid rgba(255,255,255,0.05); box-shadow: 0 10px 30px rgba(0,0,0,0.2); }
        .qr-bg { background: #fff; padding: 15px; border-radius: 15px; display: inline-block; margin-bottom: 20px; transition: 0.3s; }
        .qr-bg:hover { transform: scale(1.05); }
        .qr-code { width: 180px; height: 180px; }
        .upi-pill { border: 2px dashed rgba(79, 172, 254, 0.5); padding: 12px; border-radius: 12px; color: var(--neon-blue); font-size: 15px; font-weight: 600; cursor: pointer; background: rgba(79, 172, 254, 0.05); transition: 0.3s; }
        .upi-pill:hover { background: rgba(79, 172, 254, 0.1); border-color: var(--neon-blue); }

        /* QR Instructions */
        .qr-instructions { margin-top: 20px; background: rgba(79, 172, 254, 0.1); border-radius: 12px; padding: 12px; border-left: 3px solid var(--accent); text-align: left; }
        .qr-instructions p { font-size: 11px; color: #b0b7c4; margin: 6px 0; line-height: 1.4; }
        .qr-instructions i { color: var(--neon-blue); font-style: normal; font-weight: 600; }

        /* UTR Input */
        .utr-container { padding: 0 15px; margin-bottom: 15px; }
        .utr-label { color: #ff4d4d; font-size: 12px; font-weight: 600; margin-bottom: 10px; display: block; }
        .input-box { display: flex; background: #0a0e16; border: 1px solid #2d333b; border-radius: 12px; overflow: hidden; transition: 0.3s; }
        .input-box:focus-within { border-color: var(--accent); box-shadow: 0 0 15px rgba(79, 172, 254, 0.2); }
        .input-box input { flex: 1; background: transparent; border: none; padding: 18px; color: #fff; outline: none; font-size: 16px; font-weight: 600; letter-spacing: 2px; }
        .paste-btn { background: linear-gradient(90deg, #ae37ff, #4facfe); border: none; color: #fff; padding: 0 25px; font-weight: 800; cursor: pointer; font-size: 14px; }

        /* Reminder Box */
        .reminder-box { background: rgba(255, 77, 77, 0.1); margin: 0 15px 20px; padding: 12px 15px; border-radius: 12px; border-left: 3px solid #ff4d4d; }
        .reminder-box p { font-size: 11px; color: #ffb4b4; margin: 6px 0; line-height: 1.4; }
        .reminder-box strong { color: #ff6b6b; }

        /* Footer Buttons */
        .footer { padding: 20px 15px; display: grid; grid-template-columns: 1fr 2fr; gap: 12px; background: rgba(8, 12, 20, 0.9); border-top: 1px solid rgba(255,255,255,0.05); }
        .btn { border: none; padding: 16px; border-radius: 14px; font-weight: 800; cursor: pointer; font-size: 14px; transition: 0.3s; text-transform: uppercase; }
        .btn-cancel { background: #1c2128; color: #8b949e; }
        .btn-submit { background: #21262d; color: #484f58; cursor: not-allowed; }
        .btn-submit.active { background: var(--vip-grad); color: #fff; box-shadow: 0 5px 20px rgba(118, 75, 162, 0.5); cursor: pointer; }
        .btn-submit:active { transform: scale(0.98); }

        /* Toast Message */
        #toast { position: fixed; top: 20px; left: 50%; transform: translateX(-50%); background: var(--neon-blue); color: #000; padding: 10px 25px; border-radius: 50px; font-size: 13px; font-weight: 700; display: none; z-index: 1000; animation: slideDown 0.4s; }
        @keyframes slideDown { from { top: -50px; } to { top: 20px; } }
        
        /* Loading Overlay */
        .loading-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            display: none;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            flex-direction: column;
            gap: 15px;
        }
        .spinner {
            width: 50px;
            height: 50px;
            border: 3px solid rgba(79,172,254,0.3);
            border-top-color: var(--accent);
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
    </style>
</head>
<body>

<div id="toast"></div>
<div class="loading-overlay" id="loadingOverlay">
    <div class="spinner"></div>
    <div style="color: #fff;">Verifying your payment...</div>
</div>

<div class="app-container">
    <div class="header">
        <span class="back-btn" onclick="history.back()">❮</span>
        <span style="font-weight: 800; font-size: 18px; letter-spacing: 1px;">AR UPI <span style="color:var(--accent)">VIP</span></span>
        <a href="https://direct.lc.chat/15861567/6" class="support-btn">SUPPORT</a>
    </div>

    <div class="amount-card">
        <div>
            <p class="amount-label">PAYABLE AMOUNT</p>
            <div class="amount-val">
                ₹<?php echo $ramt; ?> 
                <img src="https://img.icons8.com/material-rounded/24/4facfe/copy.png" style="cursor:pointer;width:24px;" onclick="copyMe('<?php echo $ramt; ?>', 'Amount Copied!')">
            </div>
        </div>
        <div class="timer-box">
            <p class="amount-label">TIME LEFT</p>
            <div class="timer-val" id="timer">15:00</div>
        </div>
    </div>

    <div class="section-title">Quick Checkout</div>
    <div class="grid-pay">
        <div class="pay-item" onclick="openApp('paytm')">
            <img src="https://diuwin10.com/assets/svg/Paytm-73b1277a.svg">
            <p>Paytm</p>
        </div>
        <div class="pay-item" onclick="openApp('phonepe')">
            <img src="https://diuwin10.com/assets/svg/PhonePe-6781c2ba.svg">
            <p>PhonePe</p>
        </div>
    </div>

    <div class="section-title">Scan QR Code</div>
    <div class="qr-card">
        <div class="qr-bg">
            <img src="<?php echo $qr_code_image; ?>" class="qr-code">
        </div>
        <div class="upi-pill" onclick="copyMe('<?php echo $upi_id; ?>', 'UPI ID Copied!')">
            <?php echo $masked_upi; ?>
        </div>
        <div class="qr-instructions">
            <p>📱 <i>1. Please use another device to scan the QR code with your payment app</i></p>
            <p>⚠️ <i>2. If you scan the QR code from this device's gallery, the payment amount may be limited (₹2000)</i></p>
        </div>
        <p style="font-size: 11px; color: #8b949e; margin-top: 15px;">Take a screenshot and pay via any UPI App</p>
    </div>

    <div class="section-title">Finalize Payment</div>
    <div class="utr-container">
        <span class="utr-label">Enter 12-Digit UTR to confirm payment</span>
        <div class="input-box">
            <input type="text" id="utr_input" placeholder="0000 0000 0000" maxlength="12" oninput="validate()">
            <button class="paste-btn" onclick="pasteIt()">PASTE</button>
        </div>
    </div>

    <div class="reminder-box">
        <p>🔔 <strong>Important reminder:</strong></p>
        <p>1. Do not pay for the same link repeatedly!</p>
        <p>2. Paytm is wake up support!</p>
    </div>

    <div class="footer">
        <button class="btn btn-cancel" onclick="history.back()">Cancel</button>
        <button class="btn btn-submit" id="sub_btn" onclick="submit()" disabled>Submit (UTR Required)</button>
    </div>
</div>

<script>
    let seconds = 900;
    const timerElem = document.getElementById('timer');
    setInterval(() => {
        if(seconds <= 0) return;
        seconds--;
        let m = Math.floor(seconds / 60);
        let s = seconds % 60;
        timerElem.innerText = `${m}:${s < 10 ? '0'+s : s}`;
    }, 1000);

    function copyMe(val, msg) {
        navigator.clipboard.writeText(val);
        const t = document.getElementById('toast');
        t.innerText = msg; t.style.display = 'block';
        setTimeout(() => t.style.display = 'none', 2500);
    }

    function validate() {
        const input = document.getElementById('utr_input');
        const btn = document.getElementById('sub_btn');
        input.value = input.value.replace(/\D/g, '');
        
        if(input.value.length === 12) {
            btn.classList.add('active');
            btn.disabled = false;
            btn.innerText = "Confirm Now";
        } else {
            btn.classList.remove('active');
            btn.disabled = true;
            btn.innerText = "Submit (UTR Required)";
        }
    }

    async function pasteIt() {
        const text = await navigator.clipboard.readText();
        document.getElementById('utr_input').value = text.replace(/\D/g, '').substring(0, 12);
        validate();
    }

    function openApp(app) {
        window.location.href = "upi://pay?pa=<?php echo $upi_id; ?>&am=<?php echo $ramt; ?>&cu=INR";
    }

    function submit() {
        const btn = document.getElementById('sub_btn');
        const utr = document.getElementById('utr_input').value;
        const loading = document.getElementById('loadingOverlay');
        
        if(utr.length !== 12) {
            alert("Please enter valid 12-digit UTR number");
            return;
        }
        
        btn.innerText = "Verifying...";
        btn.disabled = true;
        loading.style.display = 'flex';

        const data = new URLSearchParams({
            amt: '<?php echo $ramt; ?>',
            refnum: utr,
            userId: '<?php echo $uid; ?>',
            srl: '<?php echo $serial; ?>'
        });

        fetch('adddeposit.php', { 
            method: 'POST', 
            body: data,
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            }
        })
        .then(r => r.text())
        .then(res => {
            loading.style.display = 'none';
            console.log("Server Response:", res); // This will show in browser console
            
            if(res.trim() === "1") {
                window.location.href = "depositconfirm.php?amt=<?php echo $ramt; ?>&utr=" + utr;
            } else {
                alert("UTR Verification Failed. Error: " + res);
                btn.disabled = false;
                validate();
            }
        })
        .catch(error => {
            loading.style.display = 'none';
            console.error("Error:", error);
            alert("Network Error: " + error.message);
            btn.disabled = false;
            validate();
        });
    }

    window.onload = () => document.getElementById('utr_input').focus();
</script>

</body>
</html>