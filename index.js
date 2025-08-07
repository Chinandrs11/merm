const mongoose = require('mongoose'); // importamos la librería Mongoose

const {verificarToken} = require('./seguridad/auth'); // Importamos el middleware de autenticación
const path = require('path'); // Módulo para rutas absolutas
// URI de conexión a MongoDB (MongoDB Atlas en este caso). 
// Reemplaza <usuario>, <password> y <tuBase> por tus datos reales.
const mongoURI = "mongodb+srv://AndresS:123@andresdatabase.br1yqff.mongodb.net/?retryWrites=true&w=majority&appName=Andresdatabase";

// Opciones recomendadas para evitar advertencias (según la versión de Mongoose)
const options = {
  useNewUrlParser: true,    // Usa el nuevo parser de URL Mongo
  useUnifiedTopology: true  // Usa el nuevo motor de manejo de topologías
};

// Conectarse a la base de datos:
mongoose.connect(mongoURI, options)
  .then(() => console.log('✅ Conectado a MongoDB Atlas'))   // Éxito en la conexión
  .catch(err => console.error('❌ Error de conexión:', err)); // Manejo de error
const express = require('express');
const routes = require('./rutas/rutasusuario');
const routesCamiseta = require('./rutas/rutasCamiseta'); // Importamos las rutas de usuario
const app = express();
app.use(express.json());
app.use('/api/usuarios', routes); // Usamos las rutas de usuario en el prefijo /api/usuarios
app.use('/api/camisetas', routesCamiseta); // Usamos las rutas de camiseta en el prefijo /api/camisetas
// Middleware para parsear JSON en las peticiones (body-parser integrado)
//app.use(express.static(path.join(__dirname, 'public')));
   app.get('/camiseta',verificarToken, (req, res) => {
     res.sendFile(path.join(__dirname, 'public', 'camiseta.html')); // Enviamos el archivo camiseta.html
   });
   app.get('/registro', (req, res) => {
     res.sendFile(path.join(__dirname, 'public', 'registro.html')); // Enviamos el archivo registro.html
   });
   app.get('/login', (req, res) => {
      res.sendFile(path.join(__dirname, 'public', 'login.html')); // Enviamos el archivo login.html
    });
   const PORT = process.env.PORT || 3000; // Puerto por defecto o el que esté en el entorno
app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto http://localhost:${PORT}`); // Mensaje de inicio del servidor
});