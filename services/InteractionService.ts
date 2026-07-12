import { Model } from 'mongoose';
import InteractionModel, { IInteraction } from '../models/Interaction';
import TravelModel, { ITravel } from '../models/Travel';
import NarrativeNodeModel, { INarrativeNode } from '../models/NarrativeNode';

// HACK PARA SOLUCIONAR TS(2349)
const Interaction = InteractionModel as Model<IInteraction>;
const Travel = TravelModel as Model<ITravel>;
const NarrativeNode = NarrativeNodeModel as Model<INarrativeNode>;

export class InteractionService {
  /**
   * Registra una interacción y actualiza la lógica adaptativa del viaje
   */
  public static async registerEngagement(travelId: string, nodeId: string, dwellTime: number) {
    // 1. Definir el resultado según los umbrales de tiempo
    let result: 'ignorado' | 'neutro' | 'interes' = 'neutro';
    if (dwellTime < 5) result = 'ignorado';
    else if (dwellTime > 15) result = 'interes';

    // 2. Crear el registro de interacción
    const interaction = await Interaction.create({
      travel: travelId,
      node: nodeId,
      dwell_time: dwellTime,
      threshold_result: result
    });

    // 3. ACTUALIZAR EL VIAJE (Aquí solía estar el error en la línea 23)
    const travel = await Travel.findById(travelId);
    if (!travel) throw new Error('Viaje no encontrado');

    // Buscamos el nodo para saber qué tema (topic) estamos evaluando
    const node = await NarrativeNode.findById(nodeId);
    if (!node) throw new Error('Nodo narrativo no encontrado');

    // Lógica de iteración: Actualizamos los temas preferidos o ignorados
    if (result === 'interes') {
      // Evitamos duplicados en el array
      if (!travel.adaptive_logic.preferred_topics.includes(node.topic)) {
        travel.adaptive_logic.preferred_topics.push(node.topic);
      }
    } else if (result === 'ignorado') {
      if (!travel.adaptive_logic.ignored_topics.includes(node.topic)) {
        travel.adaptive_logic.ignored_topics.push(node.topic);
      }
    }

    // Guardamos los cambios en el viaje
    await travel.save();

    return interaction;
  }
}