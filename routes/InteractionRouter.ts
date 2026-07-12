import {
    Router,
    Request,
    Response,
    NextFunction
  } from "express";
  
  import passport from "passport";
  
  import { InteractionService } from "../services/InteractionService";
  import { TravelService } from "../services/TravelService";
  
  import { validateData } from "../middleware/ValidatorSchema";
  
  import {
    RegisterInteractionDTO,
    TravelInteractionsParamsDTO
  } from "../schemas/InteractionDTO";
  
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
  
  const verifyOwner = async (
    travelId: string,
    userId: string
  ): Promise<void> => {
    const state =
      await TravelService.getTravelState(travelId);
  
    if (state.travel.userId !== userId) {
      throw new Error(
        "No tienes permiso para acceder a este viaje"
      );
    }
  };
  
  router.post(
    "/",
    validateData(
      "body",
      RegisterInteractionDTO
    ),
    async (
      req: Request,
      res: Response,
      next: NextFunction
    ): Promise<void> => {
      try {
        const payload = req.user as JwtUser;
  
        await verifyOwner(
          req.body.travelId,
          payload.id
        );
  
        const interaction =
          await InteractionService.registerEngagement(
            req.body.travelId,
            req.body.nodeId,
            req.body.dwellTime
          );
  
        res.status(201).json({
          message:
            "Interacción registrada correctamente",
          interaction
        });
      } catch (error) {
        next(error);
      }
    }
  );
  
  router.get(
    "/travel/:travelId",
    validateData(
      "params",
      TravelInteractionsParamsDTO
    ),
    async (
      req: Request,
      res: Response,
      next: NextFunction
    ): Promise<void> => {
      try {
        const payload = req.user as JwtUser;
  
        await verifyOwner(
          req.params.travelId,
          payload.id
        );
  
        const interactions =
          await InteractionService.findByTravel(
            req.params.travelId
          );
  
        res.status(200).json({
          total: interactions.length,
          interactions
        });
      } catch (error) {
        next(error);
      }
    }
  );
  
  export default router;