import mongoose, { Schema, model, models, Document } from 'mongoose';

export interface INarrativeNode extends Document {
  destination_id: mongoose.Types.ObjectId;
  target_persona: 'explorador' | 'historiador';
  topic: 'fotos' | 'batallas' | 'arquitectura' | 'leyendas';
  content: {
    title: string;
    body_text: string;
    audio_url?: string;
  };
}

const NarrativeNodeSchema = new Schema<INarrativeNode>({
  destination_id: { type: Schema.Types.ObjectId, ref: 'Destination', required: true },
  target_persona: { type: String, enum: ['explorador', 'historiador'], required: true },
  topic: { type: String, enum: ['fotos', 'batallas', 'arquitectura', 'leyendas'], required: true },
  content: {
    title: String,
    body_text: String,
    audio_url: String
  }
});

export default models.NarrativeNode || model<INarrativeNode>('NarrativeNode', NarrativeNodeSchema);