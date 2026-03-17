<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("content-Type: application/json");

include "../config/database.php";

$id =$_GET['id'];
$sql ="SELECT * FROM customers WHERE id = '$id'";

$result = $conn->query($sql);
$row= $result->fetch_assoc();

echo json_encode($row);
?>
