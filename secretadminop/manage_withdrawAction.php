<?php
include('conn.php');

if (!isset($_POST['type'], $_POST['id'])) {
    echo 0;
    exit;
}

$id = intval($_POST['id']);
$type = $_POST['type'];
$remark = isset($_POST['remark']) ? mysqli_real_escape_string($conn, $_POST['remark']) : '';
$today = date('Y-m-d H:i:s');

/* ================= FIND WITHDRAW ================= */
$find = mysqli_query($conn,"
    SELECT shonu, balakedara, motta, sthiti
    FROM hintegedukolli
    WHERE shonu = '$id'
    LIMIT 1
");

if (mysqli_num_rows($find) != 1) {
    echo 0;
    exit;
}

$row = mysqli_fetch_assoc($find);
$userid = $row['balakedara'];
$amount = floatval($row['motta']);
$currentStatus = $row['sthiti'];

/* ================= DB TRANSACTION ================= */
mysqli_begin_transaction($conn);

try {

    if ($type === 'accept') {

        // ❗ Already processed safety
        if ($currentStatus != 0) {
            mysqli_rollback($conn);
            echo 0;
            exit;
        }

        $q1 = mysqli_query($conn,"
            UPDATE hintegedukolli
            SET sthiti = '1',
                tike = 'Completed',
                remarks = '$remark',
                dinankavannuracisi = '$today'
            WHERE shonu = '$id'
        ");

        if (!$q1) {
            throw new Exception('Withdraw update failed');
        }

        mysqli_commit($conn);
        echo 1;
        exit;
    }

    if ($type === 'reject') {

        // ❗ Already rejected safety
        if ($currentStatus != 0) {
            mysqli_rollback($conn);
            echo 0;
            exit;
        }

        // 1️⃣ Update withdraw status (REJECT)
        $q1 = mysqli_query($conn,"
            UPDATE hintegedukolli
            SET sthiti = '2',
                tike = 'Rejected',
                remarks = '$remark',
                dinankavannuracisi = '$today'
            WHERE shonu = '$id'
        ");

        if (!$q1) {
            throw new Exception('Withdraw reject failed');
        }

        // 2️⃣ Refund wallet
        $q2 = mysqli_query($conn,"
            UPDATE shonu_kaichila
            SET motta = ROUND(motta + $amount, 2)
            WHERE balakedara = '$userid'
        ");

        if (!$q2) {
            throw new Exception('Wallet refund failed');
        }

        mysqli_commit($conn);
        echo 2;
        exit;
    }

    mysqli_rollback($conn);
    echo 0;
    exit;

} catch (Exception $e) {
    mysqli_rollback($conn);
    echo 0;
    exit;
}
?>