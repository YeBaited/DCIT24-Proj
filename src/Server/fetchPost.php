<?php

include 'db.php';
$status = "failed";
$AllPosts = [];

try {
    $stmt = $pdo->prepare("SELECT id, timestamp, username, content, gif_id, interested, (SELECT COUNT(*) FROM post_comment WHERE post_comment.post_id = post.id) AS comment_count FROM post ORDER BY id DESC");
    $stmt->execute();

    
    $stmt->execute();

    $Posts = $stmt->fetchAll(PDO::FETCH_ASSOC);
    $AllPosts = $Posts;

    $status = "success";

} catch (Exception $e) {

};

http_response_code(200);
header('Content-Type: application/json; charset=utf-8');
$data = [
    'status' => $status,
    'posts' => $AllPosts
];
echo json_encode($data);
exit();


