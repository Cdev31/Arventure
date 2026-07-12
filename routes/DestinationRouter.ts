import {
    Router,
    Request,
    Response,
    NextFunction
  } from "express";
  
  import { DestinationService } from "../services/DestinationService";
  import { validateData } from "../middleware/ValidatorSchema";
  
  import {
    DestinationIdParamsDTO,
    DestinationQueryDTO
  } from "../schemas/DestinationDTO";
  
  const router = Router();
  
  router.get(
    "/",
    validateData("query", DestinationQueryDTO),
    async (
      req: Request,
      res: Response,
      next: NextFunction
    ): Promise<void> => {
      try {
        const category =
          typeof req.query.category === "string"
            ? req.query.category
            : undefined;
  
        const destinations = category
          ? await DestinationService.findByCategory(
              category
            )
          : await DestinationService.findAll();
  
        res.status(200).json({
          total: destinations.length,
          destinations
        });
      } catch (error) {
        next(error);
      }
    }
  );
  
  router.get(
    "/:destinationId",
    validateData(
      "params",
      DestinationIdParamsDTO
    ),
    async (
      req: Request,
      res: Response,
      next: NextFunction
    ): Promise<void> => {
      try {
        const destination =
          await DestinationService.findById(
            req.params.destinationId
          );
  
        res.status(200).json({
          destination
        });
      } catch (error) {
        next(error);
      }
    }
  );
  
  export default router;