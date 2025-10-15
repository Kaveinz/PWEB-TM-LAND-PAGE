<?php
require 'koneksi.php';

$method = $_SERVER['REQUEST_METHOD'];
$entity = isset($_GET['entity']) ? $_GET['entity'] : '';


$data = json_decode(file_get_contents('php://input'), true);

switch ($entity) {
    case 'pesanan':
        handle_pesanan($koneksi, $method, $data);
        break;
    case 'menu':
        handle_menu($koneksi, $method, $data);
        break;
    case 'testimoni':
        handle_testimoni($koneksi, $method, $data);
        break;
    default:
        http_response_code(400);
        echo json_encode(['message' => 'Entity tidak valid.']);
        break;
}


function handle_pesanan($koneksi, $method, $data) {
    switch ($method) {
        case 'GET':
            $sql = "SELECT * FROM pesanan ORDER BY tanggal_pesan DESC";
            $result = $koneksi->query($sql);
            $pesanan = [];
            while ($row = $result->fetch_assoc()) { $pesanan[] = $row; }
            echo json_encode($pesanan);
            break;
        case 'POST':
            $stmt = $koneksi->prepare("INSERT INTO pesanan (nama_pemesan, tanggal_pesan, tipe_pesanan, jumlah_porsi) VALUES (?, ?, ?, ?)");
            $stmt->bind_param("sssi", $data['nama_pemesan'], $data['tanggal_pesan'], $data['tipe_pesanan'], $data['jumlah_porsi']);
            if ($stmt->execute()) { http_response_code(201); echo json_encode(['message' => 'Pesanan berhasil dibuat!']); } 
            else { http_response_code(500); echo json_encode(['message' => 'Gagal membuat pesanan.']); }
            $stmt->close();
            break;
        case 'PUT':
            $stmt = $koneksi->prepare("UPDATE pesanan SET status = ? WHERE id = ?");
            $stmt->bind_param("si", $data['status'], $data['id']);
            if ($stmt->execute()) { echo json_encode(['message' => 'Status pesanan berhasil diubah.']); }
            else { http_response_code(500); echo json_encode(['message' => 'Gagal mengubah status pesanan.']); }
            $stmt->close();
            break;
        case 'DELETE':
            if (isset($_GET['id'])) {
                $id = intval($_GET['id']);
                $stmt = $koneksi->prepare("DELETE FROM pesanan WHERE id = ?");
                $stmt->bind_param("i", $id);
                $stmt->execute();
                echo json_encode(['message' => 'Pesanan berhasil dihapus.']);
            } else {
                $nama = $data['nama_pemesan'];
                $stmt = $koneksi->prepare("DELETE FROM pesanan WHERE nama_pemesan = ? AND status = 'Aktif'");
                $stmt->bind_param("s", $nama);
                $stmt->execute();
                if ($stmt->affected_rows > 0) { echo json_encode(['message' => "Pesanan atas nama $nama berhasil dibatalkan."]); }
                else { http_response_code(404); echo json_encode(['message' => "Tidak ditemukan pesanan aktif atas nama $nama."]); }
            }
            $stmt->close();
            break;
        default:
            http_response_code(405);
            echo json_encode(['message' => 'Metode tidak diizinkan.']);
            break;
    }
}


function handle_menu($koneksi, $method, $data) {
    switch ($method) {
        case 'GET':
            $sql = "SELECT * FROM menu ORDER BY id DESC";
            $result = $koneksi->query($sql);
            $menu = [];
            while ($row = $result->fetch_assoc()) { $menu[] = $row; }
            echo json_encode($menu);
            break;
        case 'POST':
            $id = !empty($data['id']) ? $data['id'] : null;
            if ($id) { 
                $stmt = $koneksi->prepare("UPDATE menu SET nama_menu=?, deskripsi=?, harga=?, gambar_url=? WHERE id=?");
                $stmt->bind_param("ssisi", $data['nama_menu'], $data['deskripsi'], $data['harga'], $data['gambar_url'], $id);
                $message = 'Menu berhasil diperbarui.';
            } else { 
                $stmt = $koneksi->prepare("INSERT INTO menu (nama_menu, deskripsi, harga, gambar_url) VALUES (?, ?, ?, ?)");
                $stmt->bind_param("ssis", $data['nama_menu'], $data['deskripsi'], $data['harga'], $data['gambar_url']);
                $message = 'Menu baru berhasil ditambahkan.';
            }
            if ($stmt->execute()) { echo json_encode(['message' => $message]); }
            else { http_response_code(500); echo json_encode(['message' => 'Gagal memproses data menu.']); }
            $stmt->close();
            break;
        case 'DELETE':
            $id = intval($_GET['id']);
            $stmt = $koneksi->prepare("DELETE FROM menu WHERE id = ?");
            $stmt->bind_param("i", $id);
            if ($stmt->execute()) { echo json_encode(['message' => 'Menu berhasil dihapus.']); }
            else { http_response_code(500); echo json_encode(['message' => 'Gagal menghapus menu.']); }
            $stmt->close();
            break;
    }
}


function handle_testimoni($koneksi, $method, $data) {
    switch ($method) {
        case 'GET':
            $status = isset($_GET['status']) ? $_GET['status'] : 'all';
            if ($status == 'Disetujui') {
                $sql = "SELECT * FROM testimoni WHERE status = 'Disetujui' ORDER BY tanggal_kirim DESC";
            } else {
                $sql = "SELECT * FROM testimoni ORDER BY tanggal_kirim DESC";
            }
            $result = $koneksi->query($sql);
            $testimoni = [];
            while ($row = $result->fetch_assoc()) { $testimoni[] = $row; }
            echo json_encode($testimoni);
            break;
        case 'POST':
            $stmt = $koneksi->prepare("INSERT INTO testimoni (nama_pengirim, isi_testimoni) VALUES (?, ?)");
            $stmt->bind_param("ss", $data['nama_pengirim'], $data['isi_testimoni']);
            if ($stmt->execute()) { http_response_code(201); echo json_encode(['message' => 'Terima kasih! Testimoni Anda akan kami review.']); }
            else { http_response_code(500); echo json_encode(['message' => 'Gagal mengirim testimoni.']); }
            $stmt->close();
            break;
        case 'PUT':
            $id = intval($data['id']);
            $stmt = $koneksi->prepare("UPDATE testimoni SET status = 'Disetujui' WHERE id = ?");
            $stmt->bind_param("i", $id);
            if ($stmt->execute()) { echo json_encode(['message' => 'Testimoni disetujui.']); }
            else { http_response_code(500); echo json_encode(['message' => 'Gagal menyetujui testimoni.']); }
            $stmt->close();
            break;
        case 'DELETE':
            $id = intval($_GET['id']);
            $stmt = $koneksi->prepare("DELETE FROM testimoni WHERE id = ?");
            $stmt->bind_param("i", $id);
            if ($stmt->execute()) { echo json_encode(['message' => 'Testimoni berhasil dihapus.']); }
            else { http_response_code(500); echo json_encode(['message' => 'Gagal menghapus testimoni.']); }
            $stmt->close();
            break;
    }
}

$koneksi->close();
?>