document.getElementById('form-batal').addEventListener('submit', async function(event) {
    event.preventDefault();
    const nama = document.getElementById('nama').value;
    const responseMessage = document.getElementById('response-message');
    const apiUrl ='backend/api.php?entity=pesanan';

    try {
        const response = await fetch(apiUrl, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nama_pemesan: nama })
        });
        const result = await response.json();
        if (response.ok) {
            responseMessage.textContent = result.message;
            responseMessage.className = 'mt-4 text-center font-bold text-green-600';
            document.getElementById('form-batal').reset();
        } else {
            throw new Error(result.message);
        }
    } catch (error) {
        responseMessage.textContent = `Error: ${error.message}`;
        responseMessage.className = 'mt-4 text-center font-bold text-red-600';
    }
});