# Qué tocar en tu tienda-juegos (U2.8)

## 1. Instalar cors (ejercicio 3, paso 5)
    npm install cors

## 2. package.json: añade el script
    "scripts": {
      "dev": "...lo que ya tengas...",
      "cliente": "node cliente/servidor.js"
    }

## 3. models/juego.js
Solo añade `unique: true` al título:
    titulo: { type: String, required: true, trim: true, unique: true },
Si ya tenías títulos repetidos en Atlas, bórralos y reinicia (el índice no se crea con duplicados).
Deja en Atlas solo los 6 juegos de la U2.7.

## 4. app.js
Arriba:
    const cors = require('cors');

Después de `app.use(express.json())` y ANTES de las rutas, y las rutas antes del 404:
    // CORS solo en /api y solo para el cliente del puerto 4200
    app.use('/api', cors({ origin: 'http://localhost:4200' }));

    // ...tus rutas de vistas (/juegos) como ya las tienes...
    app.use('/api/juegos', require('./routes/api'));

    // ...y después el 404 de siempre

## 5. Ejecutar (dos terminales)
    npm run dev       # API en :3000
    npm run cliente   # cliente en :4200

## Para ver el error de CORS (ejercicio 3, paso 4)
Comenta temporalmente la línea de `app.use('/api', cors(...))`, reinicia y abre
http://localhost:4200. Haz la captura de F12 > Consola y vuelve a activarla.
