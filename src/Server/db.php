<?php

$db_server = "localhost";
$port = "3306";
$db_user = "root";
$db_pass = "";
$db = "php_testdb";
$conn = "";

$dsn = "mysql:host={$db_server};port={$port};dbname={$db};charset=utf8mb4";

$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $db_user, $db_pass, $options);
} catch (PDOException $e) {
    error_log($e->getMessage());
    http_response_code(500);
    exit('Database connection failed.');
}

function isBlank(?string $str): bool
{
    return trim($str ?? '') === '';
}

// $stmt = $pdo->prepare('SELECT * FROM student_tbl');
// $stmt->execute();
// $rows = $stmt->fetchAll();

// foreach ($rows as $row) {
//     echo 'sheesh';
//     echo $row['id'];
// ;}

