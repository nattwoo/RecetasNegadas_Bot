
#  WhatsApp Bot - Notificaciones de Recetas Negadas

Este es un microservicio desarrollado en **Node.js** para automatizar el envío de notificaciones de medicamentos no surtidos vía WhatsApp.

##  Funcionalidades
* **Conexión mediante QR:** Autenticación rápida con `whatsapp-web.js`.
* **API Express:** Recibe peticiones POST para enviar mensajes y archivos adjuntos (imágenes).
* **Gestión de Sesión:** Mantiene la conexión activa localmente.

##  Requisitos e Instalación


1. **Clonar el repositorio:**
   ```bash
   git clone [https://github.com/nattwoo/RecetasNegadas_Bot.git](https://github.com/nattwoo/RecetasNegadas_Bot.git)
Instalar dependencias:
Dentro de la carpeta, ejecuta:

Bash
npm install
Ejecutar el bot:

Bash
node app.js
 Uso de la API
El bot escucha en el puerto 3000. Para enviar una notificación desde PHP o Postman, usa:

Endpoint: POST http://localhost:3000/enviar-notificacion

Cuerpo (JSON):

JSON
{
  "telefono": "951XXXXXXX",
  "mensaje": "Su receta con folio XXX ha sido procesada.",
  "ruta_local": "C:\\ruta\\al\\archivo.png"
}