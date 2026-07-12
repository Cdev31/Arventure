import {
    Router,
    Request,
    Response,
    NextFunction
  } from "express";
  
  import { RouteService } from "../services/RouteService";
  import { validateData } from "../middleware/ValidatorSchema";
  
  import {
    RouteIdParamsDTO,
    RouteQueryDTO
  } from "../schemas/RouteDTO";
  
  import { PersonaProfile } from "../db/MemoryStore";
  
  const router = Router();
  
  router.get(
    "/",
    validateData("query", RouteQueryDTO),
    async (
      req: Request,
      res: Response,
      next: NextFunction
    ): Promise<void> => {
      try {
        const persona = req.query.persona as
          | PersonaProfile
          | undefined;
  
        const routes = persona
          ? await RouteService.findByPersona(persona)
          : await RouteService.findAll();
  
        res.status(200).json({
          total: routes.length,
          routes
        });
      } catch (error) {
        next(error);
      }
    }
  );
  
  router.get(
    "/:routeId",
    validateData("params", RouteIdParamsDTO),
    async (
      req: Request,
      res: Response,
      next: NextFunction
    ): Promise<void> => {
      try {
        const route = await RouteService.findById(
          req.params.routeId
        );
  
        res.status(200).json({
          route
        });
      } catch (error) {
        next(error);
      }
    }
  );
  
  export default router;