<?php

$host = 'localhost';      
$user = 'root';           
$pass = '';               
$db   = 'ayam_pedas_db';  

$koneksi = new mysqli($host, $user, $pass, $db);


if ($koneksi->connect_error) {
    die("Koneksi gagal: " . $koneksi->connect_error);
}


header('Content-Type: application/json');
?>