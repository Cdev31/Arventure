import {
    Router,
    Request,
    Response,
    NextFunction
  } from "express";
  
  import passport from "passport";
  import { userService } from "../services/UserService";
  
  interface JwtUser {
    id: string;
    persona: "explorador" | "historiador";
  }
  
  const router = Router();
  
  router.use(
    passport.authenticate("jwt", {
      session: false
    })
  );
  
  router.get(
    "/me",
    async (
      req: Request,
      res: Response,
      next: NextFunction
    ): Promise<void> => {
      try {
        const payload = req.user as JwtUser;
  
        const user = await userService.findById(
          payload.id
        );
  
        if (!user) {
          res.status(404).json({
            message: "Usuario no encontrado"
          });
          return;
        }
  
        const userData = user.toObject();
        delete userData.password;
  
        res.status(200).json({
          user: userData
        });
      } catch (error) {
        next(error);
      }
    }
  );
  
  export default router;