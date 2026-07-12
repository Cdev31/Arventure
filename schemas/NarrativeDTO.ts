import {
    ArrayUnique,
    IsArray,
    IsEnum,
    IsMongoId,
    IsOptional
  } from "class-validator";
  
  import {
    NarrativeTopic,
    PersonaProfile
  } from "./CommonDTO";
  
  export class AdaptiveContentDTO {
    @IsMongoId({
      message: "El identificador del destino no es válido"
    })
    destinationId!: string;
  
    @IsEnum(PersonaProfile, {
      message: "El perfil debe ser explorador o historiador"
    })
    persona!: PersonaProfile;
  
    @IsOptional()
    @IsArray({
      message: "preferredTopics debe ser un arreglo"
    })
    @ArrayUnique({
      message: "preferredTopics no debe contener duplicados"
    })
    @IsEnum(NarrativeTopic, {
      each: true,
      message: "Uno de los temas preferidos no es válido"
    })
    preferredTopics: NarrativeTopic[] = [];
  
    @IsOptional()
    @IsArray({
      message: "ignoredTopics debe ser un arreglo"
    })
    @ArrayUnique({
      message: "ignoredTopics no debe contener duplicados"
    })
    @IsEnum(NarrativeTopic, {
      each: true,
      message: "Uno de los temas ignorados no es válido"
    })
    ignoredTopics: NarrativeTopic[] = [];
  }