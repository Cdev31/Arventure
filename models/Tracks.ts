import {
  Schema,
  model,
  models,
  Model,
  Types,
  HydratedDocument
} from "mongoose";

export interface IRoute {
  title: string;
  base_persona: "explorador" | "historiador";
  stops: {
    order: number;
    destination: Types.ObjectId;
  }[];
}

export type RouteDocument = HydratedDocument<IRoute>;

const RouteSchema = new Schema<IRoute>({
  title: {
    type: String,
    required: true,
    trim: true
  },

  base_persona: {
    type: String,
    enum: ["explorador", "historiador"],
    required: true
  },

  stops: {
    type: [
      {
        order: {
          type: Number,
          required: true
        },

        destination: {
          type: Schema.Types.ObjectId,
          ref: "Destination",
          required: true
        }
      }
    ],
    default: []
  }
});

const Route: Model<IRoute> =
  (models.Route as Model<IRoute> | undefined) ??
  model<IRoute>("Route", RouteSchema);

export default Route;