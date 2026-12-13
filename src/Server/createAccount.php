<?php
include 'db.php';

$rawJson = file_get_contents('php://input');
$data = json_decode($rawJson, true);

$username = $data['Username'];
$password = $data['Password'];

$status = "failed";

if (!isset($username) && !isset($password) || isBlank($username) || isBlank($password)) {
    // echo 'Invalid formatting bro!';
    return;
};

try {
    $stmt = $pdo->prepare("INSERT INTO accounts(username, password) VALUES(:username, :password)");
    $stmt->execute([
        'username' => $username,
        'password' => password_hash($password, PASSWORD_BCRYPT)
    ]);
    $status = "success";

} catch (Exception $e) {
    // echo 'Error occured! ' . $e->getMessage();
    $status = "failed";
};

http_response_code(200);
header('Content-Type: application/json; charset=utf-8');
$data = [
    'status' => $status,
];
echo json_encode($data);
exit();
