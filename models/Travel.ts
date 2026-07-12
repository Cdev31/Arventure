import mongoose, { Schema, model, models, Document } from 'mongoose';

export interface ITravel extends Document {
  user: mongoose.Types.ObjectId;
  route: mongoose.Types.ObjectId;
  current_stop_index: number;
  status: 'en_progreso' | 'completado' | 'dormido'; // Agregamos 'dormido'
  scheduled_date: Date; // Fecha planificada o de inicio
  is_paused: boolean;   // Control de pausa
  adaptive_logic: {
    preferred_topics: string[];
    ignored_topics: string[];
  };
  last_activity: Date;
}

const TravelSchema = new Schema<ITravel>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  route: { type: Schema.Types.ObjectId, ref: 'Route', required: true },
  current_stop_index: { type: Number, default: 0 },
  status: { 
    type: String, 
    enum: ['en_progreso', 'completado', 'dormido'], 
    default: 'en_progreso' 
  },
  scheduled_date: { type: Date, default: Date.now }, // Fecha del viaje
  is_paused: { type: Boolean, default: false },
  adaptive_logic: {
    preferred_topics: [String],
    ignored_topics: [String]
  },
  last_activity: { type: Date, default: Date.now }
}, { timestamps: true });

export default models.Travel || model<ITravel>('Travel', TravelSchema);