document.getElementById('form-pesanan').addEventListener('submit', async function(event) {
    event.preventDefault();

    const formData = {
        nama_pemesan: document.getElementById('nama').value,
        tanggal_pesan: document.getElementById('tanggal').value,
        tipe_pesanan: document.querySelector('input[name="tipe"]:checked').value,
        jumlah_porsi: document.getElementById('porsi').value
    };
    const responseMessage = document.getElementById('response-message');
    const apiUrl = 'backend/api.php?entity=pesanan';

    try {
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        if (response.ok) {
            responseMessage.textContent = result.message;
            responseMessage.className = 'mt-4 text-center font-bold text-green-600';
            document.getElementById('form-pesanan').reset();
        } else {
            throw new Error(result.message);
        }
    } catch (error) {
        responseMessage.textContent = `Error: ${error.message}`;
        responseMessage.className = 'mt-4 text-center font-bold text-red-600';
    }
});