import User from '../models/Users';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export class AuthService {
  private static readonly JWT_SECRET = process.env.JWT_SECRET || 'hackathon_secret';

  /**
   * Registra un nuevo usuario con matriz de intereses inicial
   */
  public static async register(userData: any) {
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    
    const newUser = new User({
      ...userData,
      password: hashedPassword,
      interest_matrix: { fotos: 5, batallas: 5, arquitectura: 5, leyendas: 5 }
    });

    return await newUser.save();
  }

  /**
   * Valida credenciales y genera token de sesión
   */
  public static async login(email: string, pass: string) {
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