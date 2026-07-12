import {
  Schema,
  model,
  models,
  Model,
  Types,
  HydratedDocument
} from "mongoose";

export interface IInteraction {
  travel: Types.ObjectId;
  node: Types.ObjectId;
  dwell_time: number;
  threshold_result: "ignorado" | "neutro" | "interes";
  createdAt?: Date;
  updatedAt?: Date;
}

export type InteractionDocument =
  HydratedDocument<IInteraction>;

const InteractionSchema = new Schema<IInteraction>(
  {
    travel: {
      type: Schema.Types.ObjectId,
      ref: "Travel",
      required: true
    },

    node: {
      type: Schema.Types.ObjectId,
      ref: "NarrativeNode",
      required: true
    },

    dwell_time: {
      type: Number,
      required: true,
      min: 0
    },

    threshold_result: {
      type: String,
      enum: ["ignorado", "neutro", "interes"],
      required: true
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

const Interaction: Model<IInteraction> =
  (models.Interaction as Model<IInteraction> | undefined) ??
  model<IInteraction>(
    "Interaction",
    InteractionSchema
  );

export default Interaction;