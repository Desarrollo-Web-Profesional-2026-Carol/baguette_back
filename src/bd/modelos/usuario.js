import mongoose, { Schema } from 'mongoose';

const userSchema = new Schema({
  username: { 
    type: String, 
    required: true, 
    unique: true 
  },
  password: { 
    type: String, 
    required: true 
  },
}, {
  timestamps: true // Agrega createdAt y updatedAt automáticamente
});

export const Usuario = mongoose.model('usuario', userSchema);