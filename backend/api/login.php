<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST,GET,OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if($_SERVER['REQUEST_METHOD']==="OPTIONS"){
    http_response_code(200);
    exit();
}

include "../config/database.php";

$data = json_decode(file_get_contents("php://input"), true);

$email = $data['email'] ?? '';
$password = $data['password'] ?? '';

$hashedPassword = md5($password);

$sql = "SELECT * FROM users WHERE email='$email' AND password='$hashedPassword'";
$result = $conn->query($sql);

if($result->num_rows > 0){
    echo "success";
}
else{
    echo "invalid";
}

?>
