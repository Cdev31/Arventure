import {
    Router,
    Application
  } from "express";
  
  import passport from "passport";
  
  import authRouter from "./AuthRouter";
  import userRouter from "./UserRouter";
  import routeRouter from "./RouteRouter";
  import travelRouter from "./TravelRouter";
  import narrativeRouter from "./NarrativeRouter";
  import interactionRouter from "./InteractionRouter";
  import destinationRouter from "./DestinationRouter";
  
  import { jwtStrategy } from "../utils/strategy/JwtStrategy";
  
  export function routerApp(
    app: Application
  ): void {
    const router = Router();
  
    passport.use("jwt", jwtStrategy);
  
    router.use("/auth", authRouter);
    router.use("/users", userRouter);
    router.use("/routes", routeRouter);
    router.use("/travels", travelRouter);
    router.use("/narrative", narrativeRouter);
    router.use("/interactions", interactionRouter);
    router.use("/destinations", destinationRouter);
  
    app.use("/api/v1", router);
  }