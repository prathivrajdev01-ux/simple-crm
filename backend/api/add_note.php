<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET,POST,OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

include "../config/database.php";

$data = json_decode(file_get_contents("php://input"),true);
$customer_id=$data['customer_id'];
$note=$data['note'];

$sql = "INSERT INTO notes (customer_id,note) VALUES ('$customer_id','$note')";

if($conn->query($sql)){
    echo "success";
}
else{
    echo "error";
}
?>