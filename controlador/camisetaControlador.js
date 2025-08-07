
const  Camiseta = require('../modelos/camisetaEsquema'); // Importa el modelo de Usuario
// Obtener todos los usuarios
exports.obtenerCamisetas = async (req, res) => {
  try {
    const camisetas = await Camiseta.find();    // Busca todos los documentos de camisetas en la BD
    res.json(camisetas);                       // Responde con la lista en formato JSON
  } catch (error) {
    console.log(error); // Log del error en la consola
    res.status(500).json({ error: 'Error del servidor' }); // Error genérico en caso de fallo
  }
};

// Obtener una camiseta por ID
exports.obtenerCamisetaPorId = async (req, res) => {
  try {
    const camiseta = await Camiseta.findById(req.params.id); // Busca camiseta por el ID proporcionado
    if (!camiseta) {
      return res.status(404).json({ error: 'Camiseta no encontrada' }); // Si no existe, 404
    }
    res.json(camiseta); // Si existe, lo devolvemos en JSON
  } catch (error) {
    res.status(500).json({ error: 'Error del servidor' });
  }
};

// Crear una nueva camiseta
exports.crearCamiseta = async (req, res) => {
  try {
    const datosActualizados = req.body;
    const nuevaCamiseta = new Camiseta(datosActualizados);
    const camisetaGuardada = await nuevaCamiseta.save();      // Guardamos en la base de datos
    res.status(201).json(camisetaGuardada);    // Devolvemos la camiseta creada con código 201 (Creado)
  } catch (error) {
    res.status(500).json({ error: 'Error al crear camiseta' }); // Posibles errores de validación
  }
};

// Actualizar una camiseta existente
exports.modificarCamiseta = async (req, res) => {
  try {
    const datosActualizados = req.body;
    const camisetaActualizada = await Camiseta.findByIdAndUpdate(
      req.params.id,
      datosActualizados,
      { new: true } // opción new:true para obtener el documento actualizado
    );
    if (!camisetaActualizada) {
      return res.status(404).json({ error: 'Camiseta no encontrada' });
    }
    res.json(camisetaActualizada);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar camiseta' });
  }
};

// Eliminar una camiseta
exports.eliminarCamiseta = async (req, res) => {
  try {
    const camisetaEliminado = await Camiseta.findByIdAndDelete(req.params.id);
    if (!camisetaEliminado) {
      return res.status(404).json({ error: 'Camiseta no encontrada' });
    }
    res.json({ message: 'Camiseta eliminada' });
  } catch (error) {
    res.status(500).json({ error: 'Error del servidor' });
  }
};