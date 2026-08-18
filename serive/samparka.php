<?php
	$conn = mysqli_connect('localhost', 'club532583_yaarwin', 'club532583_yaarwin', 'club532583_yaarwin');
	
	if (!$conn) {
		echo "Error: " . mysqli_connect_error();
		exit();
	}
	
	date_default_timezone_set("Asia/Kolkata"); 
?>