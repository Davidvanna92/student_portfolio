<?php
//login.php

$username = $_POST['username'];
$password = $_POST['password'];

if ($username === "admin" && $password === "1234") {
    header("Location: admin.php");
    exit();
} else {
    echo "Login failed.";
}

?>