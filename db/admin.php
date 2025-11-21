<?php
// admin.php

$conn = new mysqli("localhost", "root", "", "portfolio_db");


if ($conn->connect_error) {
die("Connection failed: " . $conn->connect_error);
}


$result = $conn->query("SELECT * FROM messages");


echo "<h2>Messages Received</h2>";
echo "<table border='1' style='border-collapse: collapse; width: 100%;'>";
echo "<tr><th>Name</th><th>Email</th><th>Message</th></tr>";


while($row = $result->fetch_assoc()) {
echo "<tr><td>" . htmlspecialchars($row['name']) . "</td><td>" . htmlspecialchars($row['email']) . "</td><td>" . htmlspecialchars($row['message']) . "</td></tr>";
}


echo "</table>";
$conn->close();
?>