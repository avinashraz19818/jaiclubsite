<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $dbFile = 'database.json';
    $current_data = file_exists($dbFile) ? json_decode(file_get_contents($dbFile), true) : [];
    
    // Image Upload Logic
    $uploaded_images = [];
    if (!is_dir('uploads')) { mkdir('uploads', 0777, true); }

    foreach ($_FILES as $key => $file) {
        if ($file['error'] == 0) {
            $filename = time() . "_" . basename($file['name']);
            $target = "uploads/" . $filename;
            if (move_uploaded_file($file['tmp_name'], $target)) {
                $uploaded_images[$key] = $target;
            }
        }
    }

    $newData = [
        "id" => time(),
        "date" => date("Y-m-d H:i:s"),
        "type" => $_POST['form_type'] ?? 'Unknown',
        "uid" => $_POST['uid'] ?? 'N/A',
        "email" => $_POST['email'] ?? 'N/A',
        "description" => $_POST['description'] ?? 'N/A',
        "images" => $uploaded_images, // Yahan saare screenshots store ho rahe hain
        "status" => "Unsolved",
        "remarks" => ""
    ];

    array_push($current_data, $newData);
    file_put_contents($dbFile, json_encode($current_data, JSON_PRETTY_PRINT));

    echo "<script>alert('Submitted Successfully!'); window.location='index.html';</script>";
}
?>