<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET,POST,OPTION");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: appliation/json");

include "../config/database.php";


$today= date("Y-m-d");
$total = $conn->query("SELECT COUNT(*) as count FROM customers")->fetch_assoc()['count'];
$new =$conn->query("SELECT COUNT(*) as count FROM customers WHERE status='New'")->fetch_assoc()['count'];
$process = $conn->query("SELECT COUNT(*) as count FROM  customers WHERE status='In process'")->fetch_assoc()['count'];
$closed = $conn->query("SELECT COUNT(*) as count FROM customers WHERE status='Closed'")->fetch_assoc()['count'];
$today_followups = $conn->query("SELECT COUNT(*) as count FROM customers WHERE follow_up_date='$today'")->fetch_assoc()['count'];

echo json_encode([
    "total"=>$total,
    "new"=>$new,
    "process"=>$process,
    "closed"=>$closed,
    "today"=>$today_followups
]);
?>