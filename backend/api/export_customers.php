<?php

include "../config/database.php";

header('Content-Type: text/csv');
header('Content-Disposition: attachment; filename="customers.csv"');

$output = fopen("php://output", "w");

fputcsv($output, ["ID","Name","Phone","Email","Source","Status","Follow Up Date"]);

$sql = "SELECT id,name,phone,email,source,status,follow_up_date FROM customers";

$result = $conn->query($sql);

while($row = $result->fetch_assoc()){
    fputcsv($output,$row);
}

fclose($output);

?>
