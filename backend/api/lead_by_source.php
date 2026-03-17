<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Content-Type: application/json");


include "../config/database.php";

$sql = "SELECT source, COUNT(*) as total 
        FROM customers 
        GROUP BY source";

$result = $conn->query($sql);

$data = [];

while($row = $result->fetch_assoc()){
    $data[] = $row;
}

echo json_encode($data);

?>
