<?php
session_start();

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
    $stmt = $pdo->prepare("SELECT * FROM accounts WHERE username = ?");
    $stmt->execute([
        $username,
    ]);

    $user = $stmt->fetch();

    if ($user && password_verify($password, $user['password'])) {
        $status = "success";

        $_SESSION["username"] = $username;
        $_SESSION["password"] = $password;
    } else {
        $status = "failed";
    }

} catch (Exception $e) {
    $status = "failed";
};


http_response_code(200);
header('Content-Type: application/json; charset=utf-8');
$data = [
    'status' => $status,
];
echo json_encode($data);

exit();
