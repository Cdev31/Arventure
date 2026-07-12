import {
  IsOptional,
  IsString,
  MinLength
} from "class-validator";

import { DestinationIdParamsDTO as CommonDestinationIdParamsDTO } from "./CommonDTO";

export { CommonDestinationIdParamsDTO as DestinationIdParamsDTO };

export class DestinationQueryDTO {
  @IsOptional()
  @IsString({
    message: "La categoría debe ser texto"
  })
  @MinLength(2, {
    message: "La categoría debe tener al menos 2 caracteres"
  })
  category?: string;
}