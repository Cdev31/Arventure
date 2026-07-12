import {
  Schema,
  model,
  models,
  Model,
  HydratedDocument
} from "mongoose";

export interface IDestination {
  name: string;
  location: {
    lat: number;
    lng: number;
  };
  ar_assets: {
    model_url: string;
    marker_url: string;
    scale: number[];
  };
}

export type DestinationDocument =
  HydratedDocument<IDestination>;

const DestinationSchema = new Schema<IDestination>({
  name: {
    type: String,
    required: true,
    trim: true
  },

  location: {
    lat: {
      type: Number,
      required: true,
      min: -90,
      max: 90
    },

    lng: {
      type: Number,
      required: true,
      min: -180,
      max: 180
    }
  },

  ar_assets: {
    model_url: {
      type: String,
      required: true
    },

    marker_url: {
      type: String,
      required: true
    },

    scale: {
      type: [Number],
      default: [1, 1, 1]
    }
  }
});

const Destination: Model<IDestination> =
  (models.Destination as Model<IDestination> | undefined) ??
  model<IDestination>(
    "Destination",
    DestinationSchema
  );

export default Destination;