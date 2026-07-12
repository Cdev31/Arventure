import mongoose, { Schema, model, models, Document } from 'mongoose';

export interface IRoute extends Document {
  title: string;
  base_persona: 'explorador' | 'historiador';
  stops: { order: number; destination: mongoose.Types.ObjectId }[];
}

const RouteSchema = new Schema<IRoute>({
  title: { type: String, required: true },
  base_persona: { type: String, enum: ['explorador', 'historiador'], required: true },
  stops: [{ 
    order: Number, 
    destination: { type: Schema.Types.ObjectId, ref: 'Destination' } 
  }]
});

export default models.Route || model<IRoute>('Route', RouteSchema);