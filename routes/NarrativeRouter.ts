import {
    Router,
    Request,
    Response,
    NextFunction
  } from "express";
  
  import passport from "passport";
  
  import { NarrativeService } from "../services/NarrativeService";
  import { TravelService } from "../services/TravelService";
  
  import { validateData } from "../middleware/ValidatorSchema";
  import { TravelIdParamsDTO } from "../schemas/TravelDTO";
  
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
    "/travels/:travelId/next-node",
    validateData("params", TravelIdParamsDTO),
    async (
      req: Request,
      res: Response,
      next: NextFunction
    ): Promise<void> => {
      try {
        const payload = req.user as JwtUser;
  
        const state =
          await TravelService.getTravelState(
            req.params.travelId
          );
  
        if (state.travel.userId !== payload.id) {
          res.status(403).json({
            message:
              "No tienes permiso para acceder a este viaje"
          });
          return;
        }
  
        const node =
          await NarrativeService.getNextNode(
            req.params.travelId
          );
  
        if (!node) {
          res.status(404).json({
            message:
              "No quedan nodos narrativos en la parada actual",
            nextAction: "next-stop"
          });
          return;
        }
  
        res.status(200).json({
          node
        });
      } catch (error) {
        next(error);
      }
    }
  );
  
  export default router;