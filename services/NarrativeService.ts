import NarrativeNode from '../models/NarrativeNode';

export class NarrativeService {
  /**
   * Obtiene el contenido adaptado al perfil y los intereses del viaje actual
   */
  public static async getAdaptiveContent(
    destinationId: string, 
    persona: string, 
    preferredTopics: string[], 
    ignoredTopics: string[]
  ) {
    // 1. Buscamos todos los nodos del destino que coincidan con la Persona
    // Excluimos los temas que el usuario ha ignorado (<5s)
    const availableNodes = await NarrativeNode.find({
      destination_id: destinationId,
      target_persona: persona,
      topic: { $nin: ignoredTopics }
    });

    // 2. Intentamos priorizar un tema que ya sabemos que le gusta (>15s)
    const prioritizedNode = availableNodes.find(node => 
      preferredTopics.includes(node.topic)
    );

    // 3. Retornamos el priorizado o el primero de la lista por defecto
    return prioritizedNode || availableNodes[0];
  }
}