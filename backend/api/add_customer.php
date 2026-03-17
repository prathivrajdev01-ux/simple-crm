<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET,POST,OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if($_SERVER['REQUEST_METHOD']==="OPTIONS"){
    http_response_code(200);
    exit();
}

include "../config/database.php";

$data=json_decode(file_get_contents("php://input"),true);
$name=$data['name'] ?? '';
$email=$data['email'] ?? '';
$phone=$data['phone'] ?? '';
$status=$data['status'] ?? '';
$followUp=$data['follow_up_date'] ?? '';
$source=$data['source'] ?? '';

$sql = "INSERT INTO customers (name,email,phone,status,follow_up_date,source) VALUES ('$name','$email','$phone','$status','$followUp','$source')";

if($conn->query($sql)){
    echo "success";
}
else{
    echo "error";
}
?>