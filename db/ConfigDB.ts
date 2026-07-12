import mongoose, { Model } from "mongoose";
import { config } from "../config/ConfigEnv";

import User from "../models/Users";
import Destination from "../models/Destination";
import Tracks from "../models/Tracks";
import Travel from "../models/Travel";
import NarrativeNode from "../models/NarrativeNode";

type AnyMongooseModel = Model<any>;

const models: AnyMongooseModel[] = [
  User,
  Destination,
  Tracks,
  Travel,
  NarrativeNode
];

const initializeModels = async (): Promise<void> => {
  const shouldSyncIndexes =
    process.env.SYNC_INDEXES === "true";

  for (const model of models) {
    if (shouldSyncIndexes) {
      const removedIndexes = await model.syncIndexes();

      console.log(
        `Índices sincronizados: ${model.modelName}`,
        removedIndexes.length > 0
          ? `Eliminados: ${removedIndexes.join(", ")}`
          : "Sin índices eliminados"
      );
    } else {
      await model.init();

      console.log(
        `Modelo inicializado: ${model.modelName}`
      );
    }
  }
};

const connectDB = async (): Promise<void> => {
  try {
    // Evita volver a conectar si ya existe una conexión activa.
    if (mongoose.connection.readyState === 1) {
      console.log("MongoDB ya está conectado");
      return;
    }

    const connection = await mongoose.connect(
      config.dbUrl,
      {
        serverSelectionTimeoutMS: 5000
      }
    );

    console.log(
      `MongoDB conectado: ${connection.connection.host}/${connection.connection.name}`
    );

    await initializeModels();
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : "Error desconocido";

    console.error(
      `Error al conectar con MongoDB: ${message}`
    );
    console.warn(
      "Continuando sin conexión a MongoDB; la API seguirá operando con los datos en memoria."
    );
  }
};

export default connectDB;