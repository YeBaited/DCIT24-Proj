<?php
session_start();
include 'db.php';

$rawJson = file_get_contents('php://input');
$data = json_decode($rawJson, true);

$postId = $data['id'];


$dataStatus = [
    'status' => 'failed'
];

if (!isset($postId) || isBlank($postId)) {

    $dataStatus['reason'] = 'Empty post id!' . $postId;
    echo json_encode($dataStatus);
    return;
}

try {
    $stmt = $pdo->prepare("SELECT username, COUNT(username) AS TotalLike FROM post_like WHERE post_id = ? GROUP BY username LIMIT 3");
    $stmt->execute([$postId]);

    $topLiker = $stmt->fetchAll(PDO::FETCH_ASSOC);
    $dataStatus['like_data'] = $topLiker;

    $stmt = $pdo->prepare("SELECT interested FROM post WHERE id = ? LIMIT 1");
    $stmt->execute([$postId]);

    $interested = $stmt->fetch(PDO::FETCH_ASSOC);
    $dataStatus['interested_count'] = $interested['interested'];

    $dataStatus['status'] = 'success';

} catch (Exception $e) {
    echo $e;
}


echo json_encode($dataStatus);
