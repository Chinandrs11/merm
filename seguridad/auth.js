const jwt = require('jsonwebtoken');

function verificarToken(req, res, next) {

  const token = req.query.token || req.headers['authorization'].split(' ')[1]; // Extraemos el token del header o query
  console.log(token); // Log del token para depuración

  try {
    const decoded = jwt.verify(token,"SECRETO_SUPER_SEGUR0");    // Verifica y decodifica el token
    req.usuarioId = decoded.id;                    // Guardamos el id del token en la request para usarlo después
    next();                                       // Token válido, continuar a la siguiente función
  } catch (err) {
    return res.status(403).json({ error: 'Token inválido o expirado' });
  }
}
module.exports = verificarToken; // Exportamos el middleware para usarlo en las rutas