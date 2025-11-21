<?php
// contact-form-handler.php

$conn = new mysqli("localhost", "root", "", "portfolio_db");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$conn->set_charset("utf8");

$name = trim($_POST['name']);
$email = trim($_POST['email']);
$message = trim($_POST['message']);

if (empty($name) || empty($email) || empty($message)) {
    die("All fields are required.");
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    die("Invalid email address.");
}

$stmt = $conn->prepare("INSERT INTO messages (name, email, message) VALUES (?, ?, ?)");
$stmt->bind_param("sss", $name, $email, $message);

if ($stmt->execute()) {
    echo "<p>Message sent successfully!</p>";
    echo '<a href="index.html">Return to homepage</a>';
    exit();
}

else {
    echo "Error: " . $stmt->error;
}

$stmt->close();
$conn->close();
?>