import {
    IsEmail,
    IsEnum,
    IsNotEmpty,
    IsString,
    MinLength
  } from "class-validator";
  
  import { PersonaProfile } from "./CommonDTO";
  
  export class RegisterUserDTO {
    @IsEmail({}, {
      message: "El correo electrónico no es válido"
    })
    email!: string;
  
    @IsString()
    @IsNotEmpty({
      message: "La contraseña es obligatoria"
    })
    @MinLength(8, {
      message: "La contraseña debe tener al menos 8 caracteres"
    })
    password!: string;
  
    @IsEnum(PersonaProfile, {
      message: "El perfil debe ser explorador o historiador"
    })
    persona_profile!: PersonaProfile;
  }
  
  export class LoginDTO {
    @IsEmail({}, {
      message: "El correo electrónico no es válido"
    })
    email!: string;
  
    @IsString()
    @IsNotEmpty({
      message: "La contraseña es obligatoria"
    })
    password!: string;
  }