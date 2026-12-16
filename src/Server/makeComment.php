<?php
session_start();
include 'db.php';

header('Content-Type: application/json; charset=utf-8');

if (!isset($_SESSION['username'])) {
    http_response_code(401);
    echo json_encode(['status' => 'failed', 'message' => 'Log in to comment.']);
    exit();
}

$data = json_decode(file_get_contents('php://input'), true);
$postId = filter_var($data['post_id'] ?? null, FILTER_VALIDATE_INT);
$content = trim($data['content'] ?? '');

if (!$postId || $postId < 1 || $content === '' || mb_strlen($content) > 280) {
    http_response_code(400);
    echo json_encode(['status' => 'failed', 'message' => 'Enter a comment of 1 to 280 characters.']);
    exit();
}

try {
    $accountStmt = $pdo->prepare('SELECT id FROM accounts WHERE username = ?');
    $accountStmt->execute([$_SESSION['username']]);
    $accountId = $accountStmt->fetchColumn();

    if (!$accountId) {
        http_response_code(401);
        echo json_encode(['status' => 'failed', 'message' => 'Your account could not be found.']);
        exit();
    }

    $stmt = $pdo->prepare('INSERT INTO post_comment (post_id, account_id, content) VALUES (?, ?, ?)');
    $stmt->execute([$postId, $accountId, $content]);

    echo json_encode([
        'status' => 'success',
        'comment' => [
            'id' => $pdo->lastInsertId(),
            'post_id' => $postId,
            'account_id' => $accountId,
            'username' => $_SESSION['username'],
            'content' => $content
        ]
    ]);
} catch (Exception $Error) {
    error_log($Error->getMessage());
    http_response_code(500);
    echo json_encode(['status' => 'failed', 'message' => 'Could not save your comment.']);
}