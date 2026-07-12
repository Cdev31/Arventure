import { Transform } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
  MinLength
} from 'class-validator';

export enum PersonaProfile {
  EXPLORADOR = 'explorador',
  HISTORIADOR = 'historiador'
}

export class RegisterDTO {
  @Transform(({ value }) =>
    typeof value === 'string'
      ? value.trim().toLowerCase()
      : value
  )
  @IsNotEmpty({
    message: 'El correo electrónico es obligatorio'
  })
  @IsEmail(
    {},
    {
      message: 'El correo electrónico no es válido'
    }
  )
  email!: string;

  @IsNotEmpty({
    message: 'La contraseña es obligatoria'
  })
  @IsString({
    message: 'La contraseña debe ser una cadena de texto'
  })
  @MinLength(8, {
    message: 'La contraseña debe contener al menos 8 caracteres'
  })
  @MaxLength(72, {
    message: 'La contraseña no puede contener más de 72 caracteres'
  })
  @Matches(/[a-z]/, {
    message: 'La contraseña debe contener una letra minúscula'
  })
  @Matches(/[A-Z]/, {
    message: 'La contraseña debe contener una letra mayúscula'
  })
  @Matches(/[0-9]/, {
    message: 'La contraseña debe contener un número'
  })
  password!: string;

  @IsNotEmpty({
    message: 'persona_profile es obligatorio'
  })
  @IsEnum(PersonaProfile, {
    message: 'persona_profile debe ser explorador o historiador'
  })
  persona_profile!: PersonaProfile;
}