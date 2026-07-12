import {
    Router,
    Request,
    Response,
    NextFunction
  } from "express";
  
  import passport from "passport";
  
  import { TravelService } from "../services/TravelService";
  import { validateData } from "../middleware/ValidatorSchema";
  
  import {
    StartTravelDTO,
    TravelIdParamsDTO
  } from "../schemas/TravelDTO";
  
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
  
  const verifyTravelOwner = async (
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
    validateData("body", StartTravelDTO),
    async (
      req: Request,
      res: Response,
      next: NextFunction
    ): Promise<void> => {
      try {
        const payload = req.user as JwtUser;
  
        const travel =
          await TravelService.startTravel(
            payload.id,
            req.body.routeId,
            req.body.scheduledDate
              ? new Date(req.body.scheduledDate)
              : undefined
          );
  
        res.status(201).json({
          message: "Viaje iniciado correctamente",
          travel
        });
      } catch (error) {
        next(error);
      }
    }
  );
  
  router.get(
    "/:travelId",
    validateData("params", TravelIdParamsDTO),
    async (
      req: Request,
      res: Response,
      next: NextFunction
    ): Promise<void> => {
      try {
        const payload = req.user as JwtUser;
  
        await verifyTravelOwner(
          req.params.travelId,
          payload.id
        );
  
        const state =
          await TravelService.getTravelState(
            req.params.travelId
          );
  
        res.status(200).json(state);
      } catch (error) {
        next(error);
      }
    }
  );
  
  router.patch(
    "/:travelId/sleep",
    validateData("params", TravelIdParamsDTO),
    async (
      req: Request,
      res: Response,
      next: NextFunction
    ): Promise<void> => {
      try {
        const payload = req.user as JwtUser;
  
        await verifyTravelOwner(
          req.params.travelId,
          payload.id
        );
  
        const travel =
          await TravelService.sleepTravel(
            req.params.travelId
          );
  
        res.status(200).json({
          message: "Viaje pausado correctamente",
          travel
        });
      } catch (error) {
        next(error);
      }
    }
  );
  
  router.patch(
    "/:travelId/resume",
    validateData("params", TravelIdParamsDTO),
    async (
      req: Request,
      res: Response,
      next: NextFunction
    ): Promise<void> => {
      try {
        const payload = req.user as JwtUser;
  
        await verifyTravelOwner(
          req.params.travelId,
          payload.id
        );
  
        const travel =
          await TravelService.resumeTravel(
            req.params.travelId
          );
  
        res.status(200).json({
          message: "Viaje reanudado correctamente",
          travel
        });
      } catch (error) {
        next(error);
      }
    }
  );
  
  router.patch(
    "/:travelId/next-stop",
    validateData("params", TravelIdParamsDTO),
    async (
      req: Request,
      res: Response,
      next: NextFunction
    ): Promise<void> => {
      try {
        const payload = req.user as JwtUser;
  
        await verifyTravelOwner(
          req.params.travelId,
          payload.id
        );
  
        const travel =
          await TravelService.nextStop(
            req.params.travelId
          );
  
        res.status(200).json({
          message:
            travel.status === "completado"
              ? "Viaje completado"
              : "Siguiente parada seleccionada",
          travel
        });
      } catch (error) {
        next(error);
      }
    }
  );
  
  export default router;