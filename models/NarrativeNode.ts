import {
  Schema,
  model,
  models,
  Model,
  Types,
  HydratedDocument
} from "mongoose";

export interface INarrativeNode {
  destination_id: Types.ObjectId;
  target_persona: "explorador" | "historiador";
  topic: "fotos" | "batallas" | "arquitectura" | "leyendas";
  content: {
    title: string;
    body_text: string;
    audio_url?: string;
  };
}

export type NarrativeNodeDocument =
  HydratedDocument<INarrativeNode>;

const NarrativeNodeSchema = new Schema<INarrativeNode>({
  destination_id: {
    type: Schema.Types.ObjectId,
    ref: "Destination",
    required: true
  },

  target_persona: {
    type: String,
    enum: ["explorador", "historiador"],
    required: true
  },

  topic: {
    type: String,
    enum: [
      "fotos",
      "batallas",
      "arquitectura",
      "leyendas"
    ],
    required: true
  },

  content: {
    title: {
      type: String,
      required: true,
      trim: true
    },

    body_text: {
      type: String,
      required: true
    },

    audio_url: {
      type: String
    }
  }
});

const NarrativeNode: Model<INarrativeNode> =
  (models.NarrativeNode as
    | Model<INarrativeNode>
    | undefined) ??
  model<INarrativeNode>(
    "NarrativeNode",
    NarrativeNodeSchema
  );

export default NarrativeNode;