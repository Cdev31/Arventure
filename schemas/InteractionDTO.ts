import {
  IsMongoId,
  IsNumber,
  Min
} from "class-validator";

export class RegisterInteractionDTO {
  @IsMongoId({
    message: "El identificador del viaje no es válido"
  })
  travelId!: string;

  @IsMongoId({
    message: "El identificador del nodo no es válido"
  })
  nodeId!: string;

  @IsNumber({}, {
    message: "El tiempo de permanencia debe ser numérico"
  })
  @Min(0, {
    message: "El tiempo de permanencia no puede ser negativo"
  })
  dwellTime!: number;
}

export class TravelInteractionsParamsDTO {
  @IsMongoId({
    message: "El identificador del viaje no es válido"
  })
  travelId!: string;
}