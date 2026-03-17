<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Content-Type: application/json");

include "../config/database.php";

$customer_id=$_GET['customer_id'];

$sql ="SELECT * FROM notes WHERE customer_id = '$customer_id' ORDER BY created_at DESC";
$result=$conn->query($sql);
$note=[];
while($row=$result->fetch_assoc()){
    $note[]=$row;
}
echo json_encode($note);
?>