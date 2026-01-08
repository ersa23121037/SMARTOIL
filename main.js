const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
require('dotenv').config();

function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false // For simplicity in this project, ideally use preload
        },
        autoHideMenuBar: true // Modern look
    });

    win.loadFile('index.html');
}

app.whenReady().then(() => {
    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

// Handler for AI request
ipcMain.handle('get-oil-recommendation', async (event, carData) => {
    const apiKey = process.env.OPENROUTER_API_KEY || carData.apiKey;

    // --- DEMO MODE INTEGRATION ---
    // If the key is 'DEMO' or empty, we can provide a fallback for the student project presentation
    if (!apiKey || apiKey === 'DEMO') {
        const demoResponse = `
**[MODE DEMO] Rekomendasi Oli untuk ${carData.brand} ${carData.model} (${carData.year})**

Berdasarkan data mesin ${carData.cc}cc yang Anda berikan, berikut adalah rekomendasi oli yang optimal:

1.  **Shell Advance AX7 Scooter 10W-40** (Semi Synthetic)
    *   **Alasan:** Sangat cocok untuk mesin matic modern seperti ${carData.model}. Memberikan perlindungan yang baik terhadap gesekan dan menjaga suhu mesin tetap stabil.

2.  **Motul Scooter LE 10W-30**
    *   **Alasan:** Viskositas yang lebih encer (10W-30) sering direkomendasikan untuk motor keluaran terbaru (${carData.year}) guna efisiensi bahan bakar yang lebih baik.

**Saran Tambahan:**
Pastikan penggantian oli dilakukan setiap 2.000 - 3.000 KM untuk performa maksimal.

*Catatan: Ini adalah respon simulasi untuk keperluan presentasi.*
        `;
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        return { result: demoResponse };
    }
    // -----------------------------

    const prompt = `
    Saya butuh rekomendasi oli untuk kendaraan berikut:
    Jenis: ${carData.type}
    Merek: ${carData.brand}
    Model/Tipe: ${carData.model}
    Tahun: ${carData.year}
    Kapasitas Mesin: ${carData.cc} cc

    Berikan rekomendasi oli yang spesifik (merek dan viskositas) dan alasan singkatnya.
    Jawab dalam bahasa Indonesia yang sopan dan membantu.
    `;

    try {
        // Dynamic import for node-fetch if needed locally, but we can use built-in fetch in Electron >= 18
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "model": "google/gemini-2.0-flash-exp:free", // Using a free/common model
                "messages": [
                    { "role": "system", "content": "Anda adalah asisten ahli otomotif yang spesialis dalam rekomendasi oli kendaraan." },
                    { "role": "user", "content": prompt }
                ]
            })
        });

        if (!response.ok) {
            const errText = await response.text();
            throw new Error(`API Error: ${response.status} - ${errText}`);
        }

        const data = await response.json();
        return { result: data.choices[0].message.content };

    } catch (error) {
        console.error("Error fetching AI:", error);
        return { error: error.message };
    }
});
