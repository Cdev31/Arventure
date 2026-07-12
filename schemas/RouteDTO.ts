import {
  IsIn,
  IsMongoId,
  IsOptional,
  IsString
} from "class-validator";

export class RouteIdParamsDTO {
  @IsMongoId({
    message: "El identificador de la ruta no es válido"
  })
  routeId!: string;
}

export class RouteQueryDTO {
  @IsOptional()
  @IsString({
    message: "La persona debe ser texto"
  })
  @IsIn(["explorador", "historiador"], {
    message: "La persona debe ser explorador o historiador"
  })
  persona?: string;
}
