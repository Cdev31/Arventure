import { IsMongoId } from "class-validator";

export enum PersonaProfile {
  EXPLORADOR = "explorador",
  HISTORIADOR = "historiador"
}

export enum NarrativeTopic {
  FOTOS = "fotos",
  BATALLAS = "batallas",
  ARQUITECTURA = "arquitectura",
  LEYENDAS = "leyendas"
}

export class TravelIdParamsDTO {
  @IsMongoId({
    message: "El identificador del viaje no es válido"
  })
  travelId!: string;
}

export class DestinationIdParamsDTO {
  @IsMongoId({
    message: "El identificador del destino no es válido"
  })
  id!: string;
}