import mongoose, { Schema, model, models, Document } from 'mongoose';

export interface IUser extends Document {
  email: string;
  password?: string;
  persona_profile: 'explorador' | 'historiador';
  interest_matrix: {
    fotos: number;
    batallas: number;
    arquitectura: number;
    leyendas: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  persona_profile: { 
    type: String, 
    enum: ['explorador', 'historiador'], 
    required: true 
  },
  interest_matrix: {
    fotos: { type: Number, default: 5 },
    batallas: { type: Number, default: 5 },
    arquitectura: { type: Number, default: 5 },
    leyendas: { type: Number, default: 5 }
  }
}, { timestamps: true });

export default models.User || model<IUser>('User', UserSchema);