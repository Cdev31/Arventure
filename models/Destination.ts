import { Schema, model, models, Document } from 'mongoose';

export interface IDestination extends Document {
  name: string;
  location: { lat: number; lng: number };
  ar_assets: {
    model_url: string;
    marker_url: string;
    scale: number[];
  };
}

const DestinationSchema = new Schema<IDestination>({
  name: { type: String, required: true },
  location: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  ar_assets: {
    model_url: String,
    marker_url: String,
    scale: { type: [Number], default: [1, 1, 1] }
  }
});

export default models.Destination || model<IDestination>('Destination', DestinationSchema);