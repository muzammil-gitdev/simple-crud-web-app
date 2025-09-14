<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

$host = "localhost";
$user = "root"; // change if needed
$pass = "";     // change if needed
$dbname = "crud_app";

$conn = new mysqli($host, $user, $pass, $dbname);
if ($conn->connect_error) {
    die(json_encode(["error" => "Database connection failed"]));
}

$method = $_SERVER["REQUEST_METHOD"];

switch ($method) {
    case "GET":
        $result = $conn->query("SELECT * FROM users ORDER BY id DESC");
        $users = [];
        while ($row = $result->fetch_assoc()) {
            $users[] = $row;
        }
        echo json_encode($users);
        break;

    case "POST":
        $data = json_decode(file_get_contents("php://input"), true);
        $stmt = $conn->prepare("INSERT INTO users (name, email, phone, gender, location) VALUES (?, ?, ?, ?, ?)");
        $stmt->bind_param("sssss", $data['name'], $data['email'], $data['phone'], $data['gender'], $data['location']);
        $stmt->execute();
        echo json_encode(["message" => "User added"]);
        break;

    case "PUT":
        $data = json_decode(file_get_contents("php://input"), true);
        $stmt = $conn->prepare("UPDATE users SET name=?, email=?, phone=?, gender=?, location=? WHERE id=?");
        $stmt->bind_param("sssssi", $data['name'], $data['email'], $data['phone'], $data['gender'], $data['location'], $data['id']);
        $stmt->execute();
        echo json_encode(["message" => "User updated"]);
        break;

    case "DELETE":
        $data = json_decode(file_get_contents("php://input"), true);
        $stmt = $conn->prepare("DELETE FROM users WHERE id=?");
        $stmt->bind_param("i", $data['id']);
        $stmt->execute();
        echo json_encode(["message" => "User deleted"]);
        break;
}
?>
