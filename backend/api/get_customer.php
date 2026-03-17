<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST,GET,OPTION");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");


include "../config/database.php";
$result= $conn->query("SELECT * FROM customers");
$customer=[];
while($row=$result->fetch_assoc()){
    $customer[]=$row;
}
echo json_encode($customer);
?>