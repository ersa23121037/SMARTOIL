const { ipcRenderer } = require('electron');

const form = document.getElementById('oil-form');
const submitBtn = document.getElementById('submit-btn');
const btnText = document.querySelector('.btn-text');
const loader = document.querySelector('.loader');
const resultArea = document.getElementById('result-area');
const resultContent = document.getElementById('result-content');

// Settings Handling
const settingsBtn = document.getElementById('settings-btn');
const settingsPanel = document.getElementById('settings-panel');
const apiKeyInput = document.getElementById('api-key-input');
const saveKeyBtn = document.getElementById('save-key-btn');

// Load API Key from localStorage
let storedKey = localStorage.getItem('openRouterApiKey');
if (!storedKey) {
    storedKey = 'DEMO'; // Default to Demo mode
    localStorage.setItem('openRouterApiKey', storedKey);
}
apiKeyInput.value = storedKey;

settingsBtn.addEventListener('click', () => {
    settingsPanel.classList.toggle('hidden');
});

saveKeyBtn.addEventListener('click', () => {
    const key = apiKeyInput.value.trim();
    if (key) {
        localStorage.setItem('openRouterApiKey', key);
        alert('API Key tersimpan!');
        settingsPanel.classList.add('hidden');
    } else {
        alert('Harap masukkan API Key.');
    }
});

// Form Submission
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Check Key
    const apiKey = localStorage.getItem('openRouterApiKey');
    if (!apiKey) {
        alert('API Key belum diatur! Silakan klik tombol pengaturan (roda gigi) untuk memasukkan OpenRouter API Key.');
        settingsPanel.classList.remove('hidden');
        return;
    }

    // UI Loading State
    submitBtn.disabled = true;
    btnText.classList.add('hidden');
    loader.classList.remove('hidden');
    resultArea.classList.add('hidden');

    const carData = {
        type: document.getElementById('type').value,
        brand: document.getElementById('brand').value,
        model: document.getElementById('model').value,
        year: document.getElementById('year').value,
        cc: document.getElementById('cc').value,
        apiKey: apiKey
    };

    try {
        const response = await ipcRenderer.invoke('get-oil-recommendation', carData);

        if (response.error) {
            alert('Terjadi kesalahan: ' + response.error);
        } else {
            // Simple markdown parsing (bolding)
            const formattedResult = response.result
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                .replace(/\n/g, '<br>');

            resultContent.innerHTML = formattedResult;
            resultArea.classList.remove('hidden');
        }

    } catch (err) {
        console.error(err);
        alert('Gagal menghubungi sistem AI.');
    } finally {
        submitBtn.disabled = false;
        btnText.classList.remove('hidden');
        loader.classList.add('hidden');
    }
});
