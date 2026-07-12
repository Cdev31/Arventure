import {
  IsDateString,
  IsMongoId,
  IsOptional
} from "class-validator";

import { TravelIdParamsDTO as CommonTravelIdParamsDTO } from "./CommonDTO";

export { CommonTravelIdParamsDTO as TravelIdParamsDTO };

export class StartTravelDTO {
  @IsMongoId({
    message: "El identificador del usuario no es válido"
  })
  userId!: string;

  @IsMongoId({
    message: "El identificador de la ruta no es válido"
  })
  routeId!: string;

  @IsOptional()
  @IsDateString({}, {
    message: "La fecha programada no es válida"
  })
  scheduledDate?: string;
}