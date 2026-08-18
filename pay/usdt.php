<?php 
include ("../serive/samparka.php");
session_start();

// 1. SECURITY HEADERS
header("X-Frame-Options: DENY");
header("X-Content-Type-Options: nosniff");

// 2. INPUT SANITIZATION
$ramt = isset($_GET['amount']) ? preg_replace('/[^0-9.]/', '', $_GET['amount']) : "10.00";
$uid  = isset($_GET['uid']) ? intval($_GET['uid']) : 0;

if ($uid <= 0) {
    die("<div style='color:white; background:#000; padding:20px;'>Access Denied: Invalid User ID</div>");
}

// Ensure 2 decimal places
$ramt = number_format((float)$ramt, 2, '.', '');

// 3. SECURE DATA FETCHING (Prepared Statements)
$stmt = $conn->prepare("SELECT maulya FROM deyyamrici WHERE sthiti='1' LIMIT 1");
$stmt->execute();
$f_upi = $stmt->get_result()->fetch_assoc();
$upi_id = $f_upi['maulya'] ?? 'T-REPLACE-WITH-YOUR-TRC20-ADDRESS';

// Fetch QR Image
$selectupi_two = mysqli_query($conn,"SELECT filename FROM `images_usdt` WHERE `status`=1 LIMIT 1");
$qr_res = mysqli_fetch_assoc($selectupi_two);
$qr_file = $qr_res['filename'] ?? '';

// 4. INTEGRITY HASH (Prevents amount tampering)
$secret_salt = "CodexHub_99_Secure"; // Isko secret rakhna
$secure_hash = hash('sha256', $uid . $ramt . $secret_salt);
$serial = 'P' . date("YmdHis") . rand(100,999);
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
    <title>USDT VIP Checkout</title>
    <link href="assets/css/wepay/weui2.min.css" rel="stylesheet">
    <script src="assets/js/wepay/jquery-2.2.4.min.js"></script>
    <script src="assets/js/wepay/clipboard.min.js"></script>
    <script src="assets/js/wepay/layer.js"></script>
    
    <style>
        :root {
            --vip-gradient: linear-gradient(90deg, #FB8466 0%, #BD5BD4 33%, #7473FA 66%, #53B2FA 100%);
            --bg-dark: #0a0b10;
            --card-bg: #161b22;
            --glass-border: rgba(255, 255, 255, 0.1);
        }

        body { 
            background-color: var(--bg-dark); 
            font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; 
            color: #c9d1d9; 
            margin: 0;
        }
        
        #wraper_all { max-width: 500px; margin: 0 auto; min-height: 100vh; display: flex; flex-direction: column; border: 1px solid var(--glass-border); }

        /* Header Section */
        .header { text-align: center; padding: 30px 15px; background: rgba(0,0,0,0.2); border-bottom: 1px solid var(--glass-border); }
        .price-display { font-size: 42px; font-weight: 800; background: var(--vip-gradient); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .unit-tag { font-size: 14px; color: #53B2FA; font-weight: bold; letter-spacing: 2px; margin-top: -5px; }

        /* Wallet Card */
        .vip-card { background: var(--card-bg); margin: 15px; border-radius: 15px; padding: 20px; border: 1px solid var(--glass-border); text-align: center; box-shadow: 0 10px 30px rgba(0,0,0,0.5); }
        .qr-box { background: white; padding: 10px; border-radius: 10px; display: inline-block; margin-bottom: 15px; }
        .qr-box img { width: 180px; height: 180px; display: block; }
        
        .address-display { 
            background: rgba(0,0,0,0.4); 
            padding: 12px; 
            border-radius: 8px; 
            font-family: 'Courier New', monospace; 
            font-size: 13px; 
            color: #FB8466; 
            word-break: break-all;
            border: 1px dashed rgba(251, 132, 102, 0.4);
            margin-bottom: 15px;
        }

        /* Form Elements */
        .input-group { margin: 20px; position: relative; }
        .txid-input { 
            width: 100%; 
            background: #0d1117; 
            border: 1px solid var(--glass-border); 
            padding: 18px; 
            border-radius: 10px; 
            color: white; 
            font-size: 16px; 
            outline: none; 
            text-align: center;
            transition: 0.3s;
        }
        .txid-input:focus { border-color: #BD5BD4; box-shadow: 0 0 15px rgba(189, 91, 212, 0.3); }

        .btn-main { 
            display: block; 
            margin: 0 20px 30px; 
            padding: 16px; 
            background: var(--vip-gradient); 
            color: white; 
            text-align: center; 
            border-radius: 10px; 
            font-weight: bold; 
            text-decoration: none;
            font-size: 16px;
            box-shadow: 0 5px 20px rgba(116, 115, 250, 0.3);
            border: none;
            cursor: pointer;
        }

        .btn-copy { background: none; border: 1px solid #7473FA; color: #7473FA; padding: 8px 25px; border-radius: 30px; font-size: 12px; cursor: pointer; font-weight: bold; }
        .tips { padding: 0 25px 20px; font-size: 12px; line-height: 1.6; color: #8b949e; }
        .red-text { color: #FB8466; font-weight: bold; }
    </style>
</head>
<body>

<div id="wraper_all">
    <div class="header">
        <img src="../assets/png/usdt-40311708.png" width="45" style="margin-bottom:10px;">
        <div class="price-display">$<?php echo $ramt; ?></div>
        <div class="unit-tag">USDT (TRC20)</div>
        <div style="font-size: 11px; opacity: 0.4; margin-top: 10px;">ORDER NO: <?php echo $serial; ?></div>
    </div>

    <div class="vip-card">
        <div class="qr-box">
            <?php if($qr_file): ?>
                <img src="../images_usdt/<?php echo $qr_file; ?>" alt="QR Code">
            <?php else: ?>
                <div style="color:black; padding:70px 0;">QR NOT FOUND</div>
            <?php endif; ?>
        </div>
        <div class="address-display" id="upi_text"><?php echo $upi_id; ?></div>
        <button class="btn-copy" id="btncopy">COPY WALLET ADDRESS</button>
    </div>

    <div class="input-group">
        <input type="text" class="txid-input" id="txid" placeholder="Enter Transaction Hash (TxID)" maxlength="64">
    </div>

    <div class="tips">
        <b style="color:white;">Security Tips:</b><br>
        1. Only transfer via <span class="red-text">TRON (TRC20)</span> network.<br>
        2. Minimum deposit is <span class="red-text">10.00 USDT</span>.<br>
        3. Save your TxID for support in case of delays.
    </div>

    <button class="btn-main" id="savebtn">CONFIRM DEPOSIT</button>
</div>

<script>
    // Copy Functionality
    $("#btncopy").click(function() {
        var addr = $("#upi_text").text();
        navigator.clipboard.writeText(addr).then(() => {
            layer.msg("Address Copied!");
        });
    });

    // Submit Functionality
    $("#savebtn").click(function() {
        var txid = $("#txid").val().trim();
        
        if(txid.length < 10) {
            layer.msg("Please enter a valid Transaction Hash");
            return;
        }

        layer.confirm("Confirm Payment Submission?<br>Amount: $<?php echo $ramt; ?>", {
            title: "VIP Secure Payment",
            btn: ["Yes, Submit", "Cancel"]
        }, function() {
            layer.load(2);
            $.ajax({
                type: "POST",
                url: "adddeposit.php",
                data: {
                    amt: "<?php echo $ramt; ?>",
                    refnum: txid,
                    srl: "<?php echo $serial; ?>",
                    uid: "<?php echo $uid; ?>",
                    hash: "<?php echo $secure_hash; ?>",
                    source: "usdt"
                },
                success: function(res) {
                    layer.closeAll('loading');
                    if(res.trim() == "1") {
                        layer.msg("Success! Redirecting...");
                        setTimeout(function(){ 
                            window.location.href = "usdtconfirm.php?amt=<?php echo $ramt; ?>&refnum="+txid; 
                        }, 2000);
                    } else {
                        layer.alert("Error: " + res);
                    }
                }
            });
        });
    });
</script>

</body>
</html>