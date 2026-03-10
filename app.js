const { Client, LocalAuth, MessageMedia } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const express = require('express');
const fs = require('fs');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const client = new Client({
    authStrategy: new LocalAuth()
});

// ✅ Bandera: solo acepta mensajes cuando WhatsApp esté listo
let isReady = false;

client.on('qr', qr => {
    console.log('📱 Escanea el código QR:');
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    isReady = true;
    console.log('✅ Bot de WhatsApp listo para enviar mensajes.');
});

client.on('disconnected', (reason) => {
    isReady = false;
    console.log('⚠️ Bot desconectado:', reason);
});

app.post('/enviar-notificacion', async (req, res) => {
    // Rechaza si WhatsApp aún no está listo
    if (!isReady) {
        return res.status(503).json({ success: false, error: 'El bot aún no está listo. Espera unos segundos e intenta de nuevo.' });
    }

    const { telefono, mensaje, ruta_local } = req.body;

    if (!telefono || !mensaje) {
        return res.status(400).json({ success: false, error: 'Faltan parámetros: telefono y mensaje son requeridos.' });
    }

    try {
        const numeroLimpio = telefono.replace(/\D/g, '');
        const chatId = `521${numeroLimpio}@c.us`;

        const rutaFinal = ruta_local || "C:\\whatsapp-bot\\imagenes\\IMSS.PNG";

        if (fs.existsSync(rutaFinal)) {
            const media = MessageMedia.fromFilePath(rutaFinal);
            await client.sendMessage(chatId, media, { caption: mensaje });
            console.log(`✅ Imagen + mensaje enviados a: ${chatId}`);
        } else {
            await client.sendMessage(chatId, mensaje);
            console.log(`⚠️ Imagen no encontrada. Solo texto enviado a: ${chatId}`);
        }

        res.status(200).json({ success: true });
    } catch (error) {
        console.error("❌ Error al enviar:", error.message);
        res.status(500).json({ success: false, error: error.message });
    }
});

app.listen(3000, () => console.log('🚀 Servidor API en puerto 3000'));
client.initialize();