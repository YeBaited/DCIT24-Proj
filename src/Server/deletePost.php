<?php
session_start();
include 'db.php';

$data = json_decode(file_get_contents('php://input'), true);
$postId = filter_var($data['id'] ?? null, FILTER_VALIDATE_INT);
$username = $_SESSION['username'] ?? null;

$response = [
    'status' => 'failed',
    'reason' => ''
];

if ($postId === false || $postId === null || $postId < 1 || isBlank($username)) {
    $response['reason'] = 'A valid post id and signed-in account are required.';
} else {
    try {
        $pdo->beginTransaction();

        $stmt = $pdo->prepare('SELECT id FROM post WHERE id = ? AND username = ? FOR UPDATE');
        $stmt->execute([$postId, $username]);

        if (!$stmt->fetch()) {
            $pdo->rollBack();
            $response['status'] = 'not_found';
            $response['reason'] = 'Post not found or you do not own it.';
        } else {
            $stmt = $pdo->prepare('DELETE FROM post_like WHERE post_id = ?');
            $stmt->execute([$postId]);

            $stmt = $pdo->prepare('DELETE FROM post WHERE id = ? AND username = ?');
            $stmt->execute([$postId, $username]);

            $pdo->commit();
            $response['status'] = 'success';
        }
    } catch (Throwable $e) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        error_log($e->getMessage());
        $response['reason'] = 'The post could not be deleted.';
        http_response_code(500);
    }
}

header('Content-Type: application/json; charset=utf-8');
echo json_encode($response);