import {
    routes,
    RouteData,
    PersonaProfile
  } from "../db/MemoryStore";
  
  export class RouteService {
    public static async findAll(): Promise<RouteData[]> {
      return routes;
    }
  
    public static async findById(
      routeId: string
    ): Promise<RouteData> {
      const route = routes.find(
        item => item.id === routeId
      );
  
      if (!route) {
        throw new Error("Ruta no encontrada");
      }
  
      return route;
    }
  
    public static async findByPersona(
      persona: PersonaProfile
    ): Promise<RouteData[]> {
      return routes.filter(
        route => route.base_persona === persona
      );
    }
  }