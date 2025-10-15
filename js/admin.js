const apiUrl = 'backend/api.php';

// Fungsi utama yang dipanggil saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    const tabs = {
        pesanan: {
            button: document.getElementById('pesanan-tab'),
            content: document.getElementById('pesanan-content'),
            loader: muatPesanan,
        },
        menu: {
            button: document.getElementById('menu-tab'),
            content: document.getElementById('menu-content'),
            loader: muatMenu,
        },
        testimoni: {
            button: document.getElementById('testimoni-tab'),
            content: document.getElementById('testimoni-content'),
            loader: muatTestimoni,
        },
    };

    function switchTab(activeTab) {
        Object.values(tabs).forEach(tab => {
            tab.button.classList.remove('border-red-500', 'text-red-600');
            tab.button.classList.add('border-transparent', 'hover:text-gray-600', 'hover:border-gray-300');
            tab.content.classList.add('hidden');
        });

        tabs[activeTab].button.classList.add('border-red-500', 'text-red-600');
        tabs[activeTab].content.classList.remove('hidden');
        tabs[activeTab].loader();
    }

    Object.keys(tabs).forEach(tabKey => {
        tabs[tabKey].button.addEventListener('click', () => switchTab(tabKey));
    });
    

    switchTab('pesanan');


    document.getElementById('menu-form').addEventListener('submit', simpanMenu);
});


async function muatPesanan() {
    const content = document.getElementById('pesanan-content');
    content.innerHTML = '<h2 class="text-2xl font-bold mb-4">Daftar Pesanan Masuk</h2>';
    try {
        const response = await fetch(`${apiUrl}?entity=pesanan`);
        const pesanan = await response.json();
        
        const table = document.createElement('table');
        table.className = 'w-full text-left';
        table.innerHTML = `
            <thead class="bg-gray-800 text-white">
                <tr>
                    <th class="p-3">Nama</th><th class="p-3">Waktu</th><th class="p-3">Tipe</th>
                    <th class="p-3">Porsi</th><th class="p-3">Status</th><th class="p-3">Aksi</th>
                </tr>
            </thead>
            <tbody id="tabel-pesanan"></tbody>`;
        content.appendChild(table);
        const tabelBody = document.getElementById('tabel-pesanan');
        
        if (pesanan.length === 0) {
            tabelBody.innerHTML = '<tr><td colspan="6" class="text-center p-4">Belum ada pesanan.</td></tr>';
            return;
        }

        pesanan.forEach(p => {
            const tombolAksi = p.status === 'Aktif'
                ? `<button class="text-blue-500" onclick="tandaiSelesai(${p.id})">Selesaikan</button>`
                : `<span class="text-gray-400">Selesai</span>`;
            const row = `
                <tr class="border-b">
                    <td class="p-3">${p.nama_pemesan}</td>
                    <td class="p-3">${new Date(p.tanggal_pesan).toLocaleString('id-ID')}</td>
                    <td class="p-3">${p.tipe_pesanan}</td>
                    <td class="p-3">${p.jumlah_porsi}</td>
                    <td class="p-3 font-bold ${p.status === 'Aktif' ? 'text-green-600' : 'text-gray-500'}">${p.status}</td>
                    <td class="p-3 space-x-3">${tombolAksi}<button class="text-red-500" onclick="hapusPesananById(${p.id})">Hapus</button></td>
                </tr>`;
            tabelBody.innerHTML += row;
        });
    } catch (error) {
        content.innerHTML += `<p class="text-red-500">Gagal memuat data pesanan.</p>`;
    }
}

async function hapusPesananById(id) {
    if (!confirm('Hapus pesanan ini?')) return;
    await fetch(`${apiUrl}?entity=pesanan&id=${id}`, { method: 'DELETE' });
    muatPesanan();
}

async function tandaiSelesai(id) {
    if (!confirm('Ubah status menjadi "Selesai"?')) return;
    await fetch(`${apiUrl}?entity=pesanan`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: id, status: 'Selesai' })
    });
    muatPesanan();
}


async function muatMenu() {
    const content = document.getElementById('menu-content');
    content.innerHTML = `
        <div class="flex justify-between items-center mb-4">
            <h2 class="text-2xl font-bold">Daftar Menu</h2>
            <button onclick="openModal()" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Tambah Menu Baru</button>
        </div>`;
    try {
        const response = await fetch(`${apiUrl}?entity=menu`);
        const menu = await response.json();
        
        const table = document.createElement('table');
        table.className = 'w-full text-left';
        table.innerHTML = `
            <thead class="bg-gray-800 text-white">
                <tr>
                    <th class="p-3">Nama Menu</th><th class="p-3">Harga</th><th class="p-3">Aksi</th>
                </tr>
            </thead>
            <tbody id="tabel-menu"></tbody>`;
        content.appendChild(table);
        const tabelBody = document.getElementById('tabel-menu');

        menu.forEach(item => {
            const row = `
                <tr class="border-b">
                    <td class="p-3">${item.nama_menu}</td>
                    <td class="p-3">Rp ${Number(item.harga).toLocaleString('id-ID')}</td>
                    <td class="p-3 space-x-3">
                        <button class="text-yellow-500" onclick='editMenu(${JSON.stringify(item)})'>Edit</button>
                        <button class="text-red-500" onclick="hapusMenu(${item.id})">Hapus</button>
                    </td>
                </tr>`;
            tabelBody.innerHTML += row;
        });
    } catch (error) {
         content.innerHTML += `<p class="text-red-500">Gagal memuat data menu.</p>`;
    }
}

function openModal() {
    document.getElementById('menu-form').reset();
    document.getElementById('menu-id').value = '';
    document.getElementById('modal-title').innerText = 'Tambah Menu Baru';
    document.getElementById('menu-modal').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('menu-modal').classList.add('hidden');
}

function editMenu(item) {
    document.getElementById('menu-id').value = item.id;
    document.getElementById('nama_menu').value = item.nama_menu;
    document.getElementById('deskripsi').value = item.deskripsi;
    document.getElementById('harga').value = item.harga;
    document.getElementById('gambar_url').value = item.gambar_url;
    document.getElementById('modal-title').innerText = 'Edit Menu';
    document.getElementById('menu-modal').classList.remove('hidden');
}

async function simpanMenu(event) {
    event.preventDefault();
    const menuData = {
        id: document.getElementById('menu-id').value,
        nama_menu: document.getElementById('nama_menu').value,
        deskripsi: document.getElementById('deskripsi').value,
        harga: parseInt(document.getElementById('harga').value),
        gambar_url: document.getElementById('gambar_url').value
    };
    await fetch(`${apiUrl}?entity=menu`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(menuData)
    });
    closeModal();
    muatMenu();
}

async function hapusMenu(id) {
    if (!confirm('Hapus menu ini?')) return;
    await fetch(`${apiUrl}?entity=menu&id=${id}`, { method: 'DELETE' });
    muatMenu();
}



async function muatTestimoni() {
    const content = document.getElementById('testimoni-content');
    content.innerHTML = '<h2 class="text-2xl font-bold mb-4">Daftar Testimoni</h2>';
    try {
        const response = await fetch(`${apiUrl}?entity=testimoni`);
        const testimoni = await response.json();
        
        const table = document.createElement('table');
        table.className = 'w-full text-left';
        table.innerHTML = `
            <thead class="bg-gray-800 text-white">
                <tr>
                    <th class="p-3">Pengirim</th><th class="p-3">Testimoni</th><th class="p-3">Status</th><th class="p-3">Aksi</th>
                </tr>
            </thead>
            <tbody id="tabel-testimoni"></tbody>`;
        content.appendChild(table);
        const tabelBody = document.getElementById('tabel-testimoni');
        
        testimoni.forEach(t => {
            const tombolAksi = t.status === 'Menunggu'
                ? `<button class="text-green-500" onclick="setujuiTestimoni(${t.id})">Setujui</button>`
                : `<span class="text-gray-400">Disetujui</span>`;
            const row = `
                <tr class="border-b">
                    <td class="p-3">${t.nama_pengirim}</td>
                    <td class="p-3">${t.isi_testimoni}</td>
                    <td class="p-3 font-bold ${t.status === 'Disetujui' ? 'text-green-600' : 'text-yellow-500'}">${t.status}</td>
                    <td class="p-3 space-x-3">${tombolAksi}<button class="text-red-500" onclick="hapusTestimoni(${t.id})">Hapus</button></td>
                </tr>`;
            tabelBody.innerHTML += row;
        });
    } catch (error) {
        content.innerHTML += `<p class="text-red-500">Gagal memuat data testimoni.</p>`;
    }
}

async function setujuiTestimoni(id) {
    if (!confirm('Setujui testimoni ini untuk ditampilkan?')) return;
    await fetch(`${apiUrl}?entity=testimoni`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: id })
    });
    muatTestimoni();
}

async function hapusTestimoni(id) {
    if (!confirm('Hapus testimoni ini secara permanen?')) return;
    await fetch(`${apiUrl}?entity=testimoni&id=${id}`, { method: 'DELETE' });
    muatTestimoni();
}