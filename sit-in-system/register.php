<?php
// Connect to database
$conn = new mysqli("localhost", "root", "", "ccs_sit_in");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Collect form data
$idNumber   = $_POST['idNumber'];
$firstName  = $_POST['firstName'];
$lastName   = $_POST['lastName'];
$middleName = $_POST['middleName'];
$course     = $_POST['course'];
$courseLevel= $_POST['courseLevel'];
$email      = $_POST['email'];
$address    = $_POST['address'];
$password   = password_hash($_POST['password'], PASSWORD_DEFAULT);

// Insert into database
$sql = "INSERT INTO users (idNumber, firstName, lastName, middleName, course, courseLevel, email, address, password)
        VALUES ('$idNumber','$firstName','$lastName','$middleName','$course','$courseLevel','$email','$address','$password')";

if ($conn->query($sql) === TRUE) {
    echo "Registration successful! <a href='login.html'>Login here</a>";
} else {
    echo "Error: " . $conn->error;
}

$conn->close();
?>
