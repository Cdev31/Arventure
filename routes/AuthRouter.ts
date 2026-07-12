import {
    Router,
    Request,
    Response,
    NextFunction
  } from "express";
  
  import { AuthService } from "../services/AuthService";
  import {
    RegisterUserDTO,
    LoginDTO
  } from "../schemas/AuthDTO";
  
  import { validateData } from "../middleware/ValidatorSchema";
  
  const router = Router();
  const authService = new AuthService();
  
  const removePassword = (user: any) => {
    const userObject =
      typeof user?.toObject === "function"
        ? user.toObject()
        : { ...user };
  
    delete userObject.password;
  
    return userObject;
  };
  
  router.post(
    "/register",
    validateData("body", RegisterUserDTO),
    async (
      req: Request,
      res: Response,
      next: NextFunction
    ): Promise<void> => {
      try {
        const email = req.body.email
          .trim()
          .toLowerCase();
  
        const existingUser =
          await AuthService.findByEmail(email);
  
        if (existingUser) {
          res.status(409).json({
            message: "Ya existe un usuario con ese correo"
          });
          return;
        }
  
        const user = await AuthService.register({
          ...req.body,
          email
        });
  
        res.status(201).json({
          message: "Usuario registrado correctamente",
          user: removePassword(user)
        });
      } catch (error) {
        next(error);
      }
    }
  );
  
  router.post(
    "/login",
    validateData("body", LoginDTO),
    async (
      req: Request,
      res: Response,
      next: NextFunction
    ): Promise<void> => {
      try {
        const email = req.body.email
          .trim()
          .toLowerCase();
  
        const result = await authService.login(
          email,
          req.body.password
        );
  
        res.status(200).json({
          message: "Inicio de sesión correcto",
          token: result.token,
          user: removePassword(result.user)
        });
      } catch (error) {
        next(error);
      }
    }
  );
  
  export default router;