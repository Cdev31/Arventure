import {
  Schema,
  model,
  models,
  Model,
  HydratedDocument
} from "mongoose";

export interface IUser {
  email: string;
  password: string;

  persona_profile: "explorador" | "historiador";

  interest_matrix: {
    fotos: number;
    batallas: number;
    arquitectura: number;
    leyendas: number;
  };

  createdAt?: Date;
  updatedAt?: Date;
}

export type UserDocument = HydratedDocument<IUser>;

const UserSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true
    },

    password: {
      type: String,
      required: true
    },

    persona_profile: {
      type: String,
      enum: ["explorador", "historiador"],
      required: true
    },

    interest_matrix: {
      fotos: {
        type: Number,
        default: 5
      },

      batallas: {
        type: Number,
        default: 5
      },

      arquitectura: {
        type: Number,
        default: 5
      },

      leyendas: {
        type: Number,
        default: 5
      }
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

const User: Model<IUser> =
  (models.User as Model<IUser> | undefined) ??
  model<IUser>("User", UserSchema);

export default User;