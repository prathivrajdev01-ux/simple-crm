<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET,POST,OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

include "../config/database.php";

$today= date("Y-m-d");
$sql = "SELECT * FROM  customers WHERE follow_up_date = '$today'";
$result=$conn->query($sql);

$customers=[];

while($row=$result->fetch_assoc()){
    $customers[]= $row;
}
echo json_encode($customers);

?>