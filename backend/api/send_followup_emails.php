<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require '../PHPMailer/PHPMailer.php';
require '../PHPMailer/SMTP.php';
require '../PHPMailer/Exception.php';

include "../config/database.php";

$today = date("Y-m-d");

$sql = "SELECT * FROM customers WHERE follow_up_date='$today'";
$result = mysqli_query($conn,$sql);

while($row = mysqli_fetch_assoc($result)){

$mail = new PHPMailer(true);

try{

$mail->isSMTP();
$mail->Host = "smtp.gmail.com";
$mail->SMTPAuth = true;

$mail->Username = "prithivirajraj6077@gmail.com";
$mail->Password = "juhyhcmwgyouayxu";

$mail->SMTPSecure = "tls";
$mail->Port = 587;

$mail->setFrom("prithivirajraj6077@gmail.com","CRM System");

$mail->addAddress($row['email']);

$mail->Subject = "Followup Reminder";

$mail->Body = "Hello ".$row['name'].", This is reminder for followup today.";

$mail->send();

echo "Email sent to ".$row['email']."<br>";

}

catch(Exception $e){

echo "Error: ".$mail->ErrorInfo;

}

}

?>
