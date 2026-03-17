<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Content-Type: application/json");

include "../config/database.php";

$sql = "SELECT id,name,phone,follow_up_date,status 
        FROM customers
        WHERE follow_up_date > CURDATE()
        ORDER BY follow_up_date ASC
        LIMIT 5";

$result = $conn->query($sql);

$data = [];

while($row = $result->fetch_assoc()){
    $data[] = $row;
}

echo json_encode($data);

?>