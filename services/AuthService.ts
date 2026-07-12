import User, { IUser } from '../models/Users';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { config } from '../config/ConfigEnv';

export class AuthService {
  private  readonly JWT_SECRET = config.jwtSecret;

  /**
   * Registra un nuevo usuario con matriz de intereses inicial
   */
  public static async register(userData: any) {
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    
    const newUser = new User({
      ...userData,
      password: hashedPassword,
      interest_matrix: { fotos: 0, batallas: 0, arquitectura: 0, leyendas: 0 }
    });

    return await newUser.save();
  }

  /**
   * Valida credenciales y genera token de sesión
   */
  public async login(email: string, pass: string) {
    const user = await User.findOne({ email });
    if (!user) throw new Error('Usuario no encontrado');

    const isMatch = await bcrypt.compare(pass, user.password);
    if (!isMatch) throw new Error('Password incorrecto');

    const token = jwt.sign(
      { id: user._id, persona: user.persona_profile },
      this.JWT_SECRET,
      { expiresIn: '24h' }
    );

    return { token, user };
  }

  public static async findByEmail(email: string) {
    return await User.findOne({ email });
  }
}