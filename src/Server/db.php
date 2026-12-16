<?php

// $db_server = "gateway01.ap-southeast-1.prod.aws.tidbcloud.com";
// $port = "4000";
// $db_user = "3zTeXb7gF82xcgQ.root";
// $db_pass = "znSWug7Pg5AI2C2q";
// $db = "main";
// $conn = "";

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
    // PDO::MYSQL_ATTR_SSL_CA       => "cert/isrgrootx1.pem", // Remove this if you just wanna use local brother
    // PDO::MYSQL_ATTR_SSL_VERIFY_SERVER_CERT => false, // Remove this if you just wanna use local brother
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

