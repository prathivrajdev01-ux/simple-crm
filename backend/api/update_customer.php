<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET,POST,OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

include "../config/database.php";

$data= json_decode(file_get_contents("php://input"),true);

$id = $data['id'];
$name= $data['name'];
$email=$data['email'];
$phone=$data['phone'];
$status=$data['status'];
$followUp=$data['follow_up_date'];
$source=$data['source'];

$sql = "UPDATE customers SET name = '$name', email = '$email', phone='$phone', status = '$status', follow_up_date ='$followUp', source='$source' WHERE id=$id ";

if($conn->query($sql)){
    echo "success";
}
else{
    echo "error";
}