import User from "../models/Users";

import {
  narrativeNodes,
  routes,
  travels,
  NarrativeNodeData,
  NarrativeTopic,
  PersonaProfile
} from "../db/MemoryStore";

export class NarrativeService {
  public static async getAdaptiveContent(
    destinationId: string,
    persona: string,
    preferredTopics: string[],
    ignoredTopics: string[],
    visitedNodeIds: string[] = []
  ): Promise<NarrativeNodeData | undefined> {
    if (
      persona !== "explorador" &&
      persona !== "historiador"
    ) {
      throw new Error("Perfil narrativo no válido");
    }

    const preferred =
      preferredTopics as NarrativeTopic[];

    const ignored =
      ignoredTopics as NarrativeTopic[];

    const availableNodes = narrativeNodes.filter(
      node =>
        node.destinationId === destinationId &&
        node.target_persona ===
          (persona as PersonaProfile) &&
        !ignored.includes(node.topic) &&
        !visitedNodeIds.includes(node.id)
    );

    availableNodes.sort((first, second) => {
      const firstPreferred = preferred.includes(
        first.topic
      )
        ? 1
        : 0;

      const secondPreferred = preferred.includes(
        second.topic
      )
        ? 1
        : 0;

      if (firstPreferred !== secondPreferred) {
        return secondPreferred - firstPreferred;
      }

      return first.order - second.order;
    });

    return availableNodes[0];
  }

  public static async getNextNode(
    travelId: string
  ): Promise<NarrativeNodeData | null> {
    const travel = travels.find(
      item => item.id === travelId
    );

    if (!travel) {
      throw new Error("Viaje no encontrado");
    }

    if (travel.status === "completado") {
      throw new Error("El viaje ya está completado");
    }

    if (travel.is_paused) {
      throw new Error("El viaje está pausado");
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

    const user = await User.findById(
      travel.userId
    ).select("-password");

    if (!user) {
      throw new Error("Usuario no encontrado");
    }

    const candidateNodes = narrativeNodes.filter(
      node =>
        node.destinationId ===
          currentStop.destinationId &&
        node.target_persona ===
          user.persona_profile &&
        !travel.visited_node_ids.includes(node.id)
    );

    const scoredNodes = candidateNodes
      .map(node => {
        let score =
          user.interest_matrix[node.topic] ?? 0;

        if (
          travel.adaptive_logic.preferred_topics.includes(
            node.topic
          )
        ) {
          score += 10;
        }

        if (
          travel.adaptive_logic.ignored_topics.includes(
            node.topic
          )
        ) {
          score -= 10;
        }

        return {
          node,
          score
        };
      })
      .sort((first, second) => {
        if (first.score !== second.score) {
          return second.score - first.score;
        }

        return first.node.order - second.node.order;
      });

    const selectedNode =
      scoredNodes[0]?.node ?? null;

    if (selectedNode) {
      travel.current_node_id = selectedNode.id;
      travel.last_activity = new Date();
      travel.updatedAt = new Date();
    }

    return selectedNode;
  }
}