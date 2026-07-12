import { randomUUID } from "crypto";

import User from "../models/Users";

import {
  interactions,
  narrativeNodes,
  routes,
  travels,
  InteractionData,
  NarrativeTopic
} from "../db/MemoryStore";

export class InteractionService {
  public static async registerEngagement(
    travelId: string,
    nodeId: string,
    dwellTime: number
  ): Promise<InteractionData> {
    if (
      !Number.isFinite(dwellTime) ||
      dwellTime < 0
    ) {
      throw new Error(
        "El tiempo de permanencia no es válido"
      );
    }

    const travel = travels.find(
      item => item.id === travelId
    );

    if (!travel) {
      throw new Error("Viaje no encontrado");
    }

    if (travel.status === "completado") {
      throw new Error(
        "El viaje ya está completado"
      );
    }

    const node = narrativeNodes.find(
      item => item.id === nodeId
    );

    if (!node) {
      throw new Error(
        "Nodo narrativo no encontrado"
      );
    }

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

    if (!currentStop) {
      throw new Error(
        "La parada actual no existe"
      );
    }

    if (
      node.destinationId !==
      currentStop.destinationId
    ) {
      throw new Error(
        "El nodo no pertenece al destino actual"
      );
    }

    let result:
      | "ignorado"
      | "neutro"
      | "interes" = "neutro";

    if (dwellTime < 5) {
      result = "ignorado";
    } else if (dwellTime > 15) {
      result = "interes";
    }

    const interaction: InteractionData = {
      id: randomUUID(),
      travelId,
      nodeId,
      dwell_time: dwellTime,
      threshold_result: result,
      createdAt: new Date()
    };

    interactions.push(interaction);

    this.updateTravelPreferences(
      travelId,
      node.topic,
      result
    );

    travel.current_node_id = node.id;

    if (
      !travel.visited_node_ids.includes(node.id)
    ) {
      travel.visited_node_ids.push(node.id);
    }

    travel.last_activity = new Date();
    travel.updatedAt = new Date();

    await this.updateUserInterest(
      travel.userId,
      node.topic,
      result
    );

    return interaction;
  }

  public static async findByTravel(
    travelId: string
  ): Promise<InteractionData[]> {
    return interactions.filter(
      interaction =>
        interaction.travelId === travelId
    );
  }

  private static updateTravelPreferences(
    travelId: string,
    topic: NarrativeTopic,
    result:
      | "ignorado"
      | "neutro"
      | "interes"
  ): void {
    const travel = travels.find(
      item => item.id === travelId
    );

    if (!travel) {
      return;
    }

    if (result === "interes") {
      travel.adaptive_logic.ignored_topics =
        travel.adaptive_logic.ignored_topics.filter(
          ignoredTopic =>
            ignoredTopic !== topic
        );

      if (
        !travel.adaptive_logic.preferred_topics.includes(
          topic
        )
      ) {
        travel.adaptive_logic.preferred_topics.push(
          topic
        );
      }
    }

    if (result === "ignorado") {
      travel.adaptive_logic.preferred_topics =
        travel.adaptive_logic.preferred_topics.filter(
          preferredTopic =>
            preferredTopic !== topic
        );

      if (
        !travel.adaptive_logic.ignored_topics.includes(
          topic
        )
      ) {
        travel.adaptive_logic.ignored_topics.push(
          topic
        );
      }
    }
  }

  private static async updateUserInterest(
    userId: string,
    topic: NarrativeTopic,
    result:
      | "ignorado"
      | "neutro"
      | "interes"
  ): Promise<void> {
    const user = await User.findById(userId);

    if (!user) {
      throw new Error("Usuario no encontrado");
    }

    const currentValue =
      user.interest_matrix[topic] ?? 0;

    let variation = 0;

    if (result === "interes") {
      variation = 1;
    }

    if (result === "ignorado") {
      variation = -1;
    }

    user.interest_matrix[topic] = Math.max(
      0,
      Math.min(10, currentValue + variation)
    );

    user.markModified("interest_matrix");

    await user.save();
  }
}