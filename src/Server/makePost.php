<?php
session_start();
include 'db.php';

$rawJson = file_get_contents('php://input');
$data = json_decode($rawJson, true);

$username = $_SESSION["username"];
$content = $data['content'];
$gif_id = $data['gif_id'];

$status = "failed";


try {
    
    if (isBlank($content) || isBlank($username)) {
        throw new Exception('Emptyh fields!');
    }

    $stmt = $pdo->prepare("INSERT INTO post(username, content, gif_id) VALUES(?,?,?)");
    $stmt->execute([
        $username,
        $content,
        $gif_id
    ]);

    $status = "success";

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
