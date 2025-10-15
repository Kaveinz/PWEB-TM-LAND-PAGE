document.getElementById('form-testimoni').addEventListener('submit', async function(event) {
    event.preventDefault();

    const formData = {
        nama_pengirim: document.getElementById('nama').value,
        isi_testimoni: document.getElementById('testimoni').value
    };
    const responseMessage = document.getElementById('response-message');
    const apiUrl = 'backend/api.php?entity=testimoni';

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
            document.getElementById('form-testimoni').reset();
        } else {
            throw new Error(result.message);
        }
    } catch (error) {
        responseMessage.textContent = `Error: ${error.message}`;
        responseMessage.className = 'mt-4 text-center font-bold text-red-600';
    }
});