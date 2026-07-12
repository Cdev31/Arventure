import { randomUUID } from "crypto";

import User from "../models/Users";

import {
  destinations,
  narrativeNodes,
  routes,
  travels,
  TravelData
} from "../db/MemoryStore";

export class TravelService {
  public static async startTravel(
    userId: string,
    routeId: string,
    date?: Date
  ): Promise<TravelData> {
    const userExists = await User.exists({
      _id: userId
    });

    if (!userExists) {
      throw new Error("Usuario no encontrado");
    }

    const route = routes.find(
      item => item.id === routeId
    );

    if (!route) {
      throw new Error("Ruta no encontrada");
    }

    if (route.stops.length === 0) {
      throw new Error("La ruta no contiene destinos");
    }

    const activeTravel = travels.find(
      travel =>
        travel.userId === userId &&
        travel.status !== "completado"
    );

    if (activeTravel) {
      throw new Error(
        "El usuario ya tiene un viaje activo"
      );
    }

    const now = new Date();

    const newTravel: TravelData = {
      id: randomUUID(),
      userId,
      routeId,
      current_stop_index: 0,
      visited_node_ids: [],
      status: "en_progreso",
      scheduled_date: date ?? now,
      is_paused: false,
      adaptive_logic: {
        preferred_topics: [],
        ignored_topics: []
      },
      last_activity: now,
      createdAt: now,
      updatedAt: now
    };

    travels.push(newTravel);

    return newTravel;
  }

  public static async sleepTravel(
    travelId: string
  ): Promise<TravelData> {
    const travel = this.findTravel(travelId);

    if (travel.status === "completado") {
      throw new Error(
        "No se puede dormir un viaje completado"
      );
    }

    travel.status = "dormido";
    travel.is_paused = true;
    travel.last_activity = new Date();
    travel.updatedAt = new Date();

    return travel;
  }

  public static async resumeTravel(
    travelId: string
  ): Promise<TravelData> {
    const travel = this.findTravel(travelId);

    if (travel.status === "completado") {
      throw new Error(
        "No se puede reanudar un viaje completado"
      );
    }

    travel.status = "en_progreso";
    travel.is_paused = false;
    travel.last_activity = new Date();
    travel.updatedAt = new Date();

    return travel;
  }

  public static async nextStop(
    travelId: string
  ): Promise<TravelData> {
    const travel = this.findTravel(travelId);

    if (travel.status === "completado") {
      throw new Error("El viaje ya está completado");
    }

    if (travel.is_paused) {
      throw new Error(
        "Debes reanudar el viaje antes de avanzar"
      );
    }

    const route = routes.find(
      item => item.id === travel.routeId
    );

    if (!route) {
      throw new Error("Ruta no encontrada");
    }

    const lastStopIndex = route.stops.length - 1;

    if (
      travel.current_stop_index >= lastStopIndex
    ) {
      travel.status = "completado";
      travel.is_paused = false;
      travel.current_node_id = undefined;
    } else {
      travel.current_stop_index += 1;
      travel.current_node_id = undefined;
    }

    travel.last_activity = new Date();
    travel.updatedAt = new Date();

    return travel;
  }

  public static async getTravelState(
    travelId: string
  ) {
    const travel = this.findTravel(travelId);

    const route = routes.find(
      item => item.id === travel.routeId
    );

    if (!route) {
      throw new Error("Ruta no encontrada");
    }

    const orderedStops = [...route.stops].sort(
      (a, b) => a.order - b.order
    );

    const currentStop =
      orderedStops[travel.current_stop_index];

    const currentDestination = currentStop
      ? destinations.find(
          destination =>
            destination.id ===
            currentStop.destinationId
        )
      : undefined;

    const currentNode = travel.current_node_id
      ? narrativeNodes.find(
          node =>
            node.id === travel.current_node_id
        )
      : undefined;

    return {
      travel,
      route: {
        ...route,
        stops: orderedStops
      },
      currentDestination: currentDestination ?? null,
      currentNode: currentNode ?? null
    };
  }

  private static findTravel(
    travelId: string
  ): TravelData {
    const travel = travels.find(
      item => item.id === travelId
    );

    if (!travel) {
      throw new Error("Viaje no encontrado");
    }

    return travel;
  }
}