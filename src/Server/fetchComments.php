<?php
include 'db.php';

header('Content-Type: application/json; charset=utf-8');

$data = json_decode(file_get_contents('php://input'), true);
$postId = filter_var($data['post_id'] ?? null, FILTER_VALIDATE_INT);

if (!$postId || $postId < 1) {
    http_response_code(400);
    echo json_encode(['status' => 'failed', 'message' => 'Invalid post.']);
    exit();
}

try {
    $stmt = $pdo->prepare(
        'SELECT post_comment.id, post_comment.post_id, post_comment.account_id, post_comment.content, accounts.username
         FROM post_comment
         JOIN accounts ON accounts.id = post_comment.account_id
         WHERE post_comment.post_id = ?
         ORDER BY post_comment.id ASC'
    );
    $stmt->execute([$postId]);

    echo json_encode(['status' => 'success', 'comments' => $stmt->fetchAll()]);
} catch (Exception $Error) {
    error_log($Error->getMessage());
    http_response_code(500);
    echo json_encode(['status' => 'failed', 'message' => 'Could not load comments.']);
}