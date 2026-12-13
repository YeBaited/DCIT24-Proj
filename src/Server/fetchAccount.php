<?php
session_start();
include 'db.php';

$data = [
    'name' => null,
    'status' => 'not found'
];

if (isset($_SESSION['username'])) {
    $data['name'] = $_SESSION['username'];
    $data['status'] = 'found';
};

echo json_encode($data);
