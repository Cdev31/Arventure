import {
  Schema,
  model,
  models,
  Model,
  Types,
  HydratedDocument
} from "mongoose";

export interface ITravel {
  user: Types.ObjectId;
  route: Types.ObjectId;
  current_stop_index: number;
  status: "en_progreso" | "completado" | "dormido";
  scheduled_date: Date;
  is_paused: boolean;

  adaptive_logic: {
    preferred_topics: string[];
    ignored_topics: string[];
  };

  last_activity: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export type TravelDocument = HydratedDocument<ITravel>;

const TravelSchema = new Schema<ITravel>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    route: {
      type: Schema.Types.ObjectId,
      ref: "Route",
      required: true
    },

    current_stop_index: {
      type: Number,
      default: 0,
      min: 0
    },

    status: {
      type: String,
      enum: [
        "en_progreso",
        "completado",
        "dormido"
      ],
      default: "en_progreso"
    },

    scheduled_date: {
      type: Date,
      default: Date.now
    },

    is_paused: {
      type: Boolean,
      default: false
    },

    adaptive_logic: {
      preferred_topics: {
        type: [String],
        default: []
      },

      ignored_topics: {
        type: [String],
        default: []
      }
    },

    last_activity: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

const Travel: Model<ITravel> =
  (models.Travel as Model<ITravel> | undefined) ??
  model<ITravel>("Travel", TravelSchema);

export default Travel;