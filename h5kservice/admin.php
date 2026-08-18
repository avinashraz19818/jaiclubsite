<?php
session_start();
$admin_user = "admin"; 
$admin_pass = "sikkim@123"; 

if(isset($_GET['logout'])) { session_destroy(); header("Location: admin.php"); exit; }
if(isset($_POST['login'])) {
    if($_POST['username'] === $admin_user && $_POST['password'] === $admin_pass) { $_SESSION['admin_logged_in'] = true; }
}
if(!isset($_SESSION['admin_logged_in'])) {
?>
<form method="POST" style="text-align:center; margin-top:100px;">
    <h2>Admin Login</h2>
    <input type="text" name="username" placeholder="Username"><br><br>
    <input type="password" name="password" placeholder="Password"><br><br>
    <button type="submit" name="login">Login</button>
</form>
<?php exit; }

$dbFile = 'database.json';
$data = file_exists($dbFile) ? json_decode(file_get_contents($dbFile), true) : [];
?>

<!DOCTYPE html>
<html>
<head>
    <title>Sikkim Admin - View Screenshots</title>
    <style>
        body { font-family: sans-serif; background: #f4f7f6; padding: 20px; }
        .card { background: #fff; padding: 20px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #eee; padding: 10px; text-align: left; }
        th { background: #4d82f7; color: white; }
        .screenshot-thumb { width: 80px; height: 80px; object-fit: cover; border-radius: 5px; cursor: pointer; border: 1px solid #ddd; }
        .status-solved { color: green; font-weight: bold; }
        .status-unsolved { color: orange; font-weight: bold; }
    </style>
</head>
<body>
    <div class="card">
        <div style="display:flex; justify-content:space-between;">
            <h2>User Complaints & Screenshots</h2>
            <a href="?logout=1" style="color:red;">Logout</a>
        </div>
        <table>
            <tr>
                <th>Time</th>
                <th>UID</th>
                <th>Type</th>
                <th>Screenshots</th>
                <th>Status</th>
                <th>Action</th>
            </tr>
            <?php foreach(array_reverse($data) as $row): ?>
            <tr>
                <td><?php echo $row['date']; ?></td>
                <td><b><?php echo $row['uid']; ?></b></td>
                <td><?php echo $row['type']; ?></td>
                <td>
                    <?php 
                    if(!empty($row['images'])){
                        foreach($row['images'] as $img_path){
                            echo "<a href='$img_path' target='_blank'><img src='$img_path' class='screenshot-thumb' title='Click to view full image'></a> ";
                        }
                    } else { echo "No Image"; }
                    ?>
                </td>
                <td class="<?php echo ($row['status'] == 'Solved') ? 'status-solved' : 'status-unsolved'; ?>">
                    <?php echo $row['status']; ?>
                </td>
                <td>
                    <form method="POST">
                        <input type="hidden" name="row_id" value="<?php echo $row['id']; ?>">
                        <textarea name="remarks" placeholder="Add remarks..."><?php echo $row['remarks'] ?? ''; ?></textarea><br>
                        <select name="status">
                            <option value="Unsolved">Processing</option>
                            <option value="Solved">Solved</option>
                        </select>
                        <button type="submit" name="update" style="background:#4d82f7; color:#fff; border:none; padding:5px; border-radius:3px;">Update</button>
                    </form>
                </td>
            </tr>
            <?php endforeach; ?>
        </table>
    </div>
</body>
</html>