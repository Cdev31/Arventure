import mongoose, { Schema, model, models, Document } from 'mongoose';

export interface IInteraction extends Document {
  travel: mongoose.Types.ObjectId;
  node: mongoose.Types.ObjectId;
  dwell_time: number;
  threshold_result: 'ignorado' | 'neutro' | 'interes';
}

const InteractionSchema = new Schema<IInteraction>({
  travel: { type: Schema.Types.ObjectId, ref: 'Travel', required: true },
  node: { type: Schema.Types.ObjectId, ref: 'NarrativeNode', required: true },
  dwell_time: { type: Number, required: true },
  threshold_result: { 
    type: String, 
    enum: ['ignorado', 'neutro', 'interes'],
    required: true
  }
}, { timestamps: true });

export default models.Interaction || model<IInteraction>('Interaction', InteractionSchema);