<?php
session_start();
include 'db.php';

$rawJson = file_get_contents('php://input');
$data = json_decode($rawJson, true);

$postId = $data['id'];

$statusData = [
    'status' => 'success',
    'reason' => ''
];

if (isBlank($postId) || !isset($_SESSION["username"])) {
    $statusData['reason'] = "Empty post id or user hasn't registered!";
    echo json_encode($statusData);

    exit();
}

if (!isset($_SESSION["timestamp_last_like"])) {
    $_SESSION["timestamp_last_like"] = 0;
};

if ((time() - $_SESSION["timestamp_last_like"]) < 1) {
    $statusData['status'] = 'failed';
    $statusData['reason'] = "Like ratelimited!";
    echo json_encode($statusData);
    exit();
};


try {
    $stmt = $pdo->prepare('UPDATE post SET interested = interested + 1 WHERE id = ?');
    $stmt->execute([$postId]);

    $stmt = $pdo->prepare('INSERT INTO post_like(post_id, username) VALUES(?, ?)');
    $stmt->execute([$postId, $_SESSION["username"]]);

    $statusData['status'] = 'success';
    $_SESSION["timestamp_last_like"] = time();
} catch (Exception $e) {
    $statusData['reason'] = $e;
    $data['status'] = 'failed';
};


echo json_encode($statusData);
exit();
