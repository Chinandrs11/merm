const mongoose = require('mongoose');
const { Schema, model } = mongoose;
// Ejemplo de esquema Camiseta (simplificado)
const CamisetaSchema = new Schema({
  creador: { type: Schema.Types.ObjectId, ref: 'Usuario' },
  torsoColor: String,
  mangaIzqColor: String,
  mangaDerColor: String,
  cuelloColorDer: String,
  cuelloColorIzq: String,
  fechaCreacion: { type: Date, default: Date.now },
  votos: [  ],       // (ver siguiente sección)
  calificacion: { type: Number, default: 0 }
});
