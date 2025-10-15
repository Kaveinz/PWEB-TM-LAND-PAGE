<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700&family=Lato:wght@400;700&display=swap" rel="stylesheet">
    <style> body { font-family: 'Lato', sans-serif; } h1, h2, h3 { font-family: 'Montserrat', sans-serif; } </style>
</head>
<body class="bg-gray-100 p-8">

    <div class="container mx-auto">
        <h1 class="text-4xl font-bold mb-6 text-center">Admin Dashboard</h1>

        <div class="mb-4 border-b border-gray-200">
            <ul class="flex flex-wrap -mb-px text-sm font-medium text-center" id="myTab" role="tablist">
                <li class="mr-2" role="presentation">
                    <button class="inline-block p-4 border-b-2 rounded-t-lg" id="pesanan-tab" type="button">Manajemen Pesanan</button>
                </li>
                <li class="mr-2" role="presentation">
                    <button class="inline-block p-4 border-b-2 rounded-t-lg" id="menu-tab" type="button">Manajemen Menu</button>
                </li>
                <li role="presentation">
                    <button class="inline-block p-4 border-b-2 rounded-t-lg" id="testimoni-tab" type="button">Manajemen Testimoni</button>
                </li>
            </ul>
        </div>

        <div id="tabContent">
            <div id="pesanan-content" role="tabpanel" class="hidden bg-white p-6 rounded-xl shadow-lg"></div>
            <div id="menu-content" role="tabpanel" class="hidden bg-white p-6 rounded-xl shadow-lg"></div>
            <div id="testimoni-content" role="tabpanel" class="hidden bg-white p-6 rounded-xl shadow-lg"></div>
        </div>
    </div>

    <div id="menu-modal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full hidden">
      <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div class="mt-3 text-center">
            <h3 class="text-lg leading-6 font-medium text-gray-900" id="modal-title">Form Menu</h3>
            <div class="mt-2 px-7 py-3">
                <form id="menu-form">
                    <input type="hidden" id="menu-id" name="id">
                    <input class="mb-3 px-3 py-2 text-gray-700 border rounded-lg w-full" type="text" id="nama_menu" placeholder="Nama Menu" required>
                    <textarea class="mb-3 px-3 py-2 text-gray-700 border rounded-lg w-full" id="deskripsi" placeholder="Deskripsi" required></textarea>
                    <input class="mb-3 px-3 py-2 text-gray-700 border rounded-lg w-full" type="number" id="harga" placeholder="Harga" required>
                    <input class="mb-3 px-3 py-2 text-gray-700 border rounded-lg w-full" type="text" id="gambar_url" placeholder="URL Gambar">
                    <div class="items-center px-4 py-3">
                        <button id="save-menu-btn" class="px-4 py-2 bg-green-500 text-white text-base font-medium rounded-md w-full shadow-sm hover:bg-green-600">Simpan</button>
                    </div>
                </form>
            </div>
            <div class="items-center px-4 py-3">
                <button onclick="closeModal()" class="px-4 py-2 bg-gray-500 text-white text-base font-medium rounded-md w-full shadow-sm hover:bg-gray-600">Batal</button>
            </div>
        </div>
      </div>
    </div>

    <script src="js/admin.js" defer></script>
</body>
</html>