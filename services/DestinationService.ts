import {
  destinations,
  DestinationData
} from "../db/MemoryStore";

export class DestinationService {
  public static async findAll(): Promise<DestinationData[]> {
    return destinations;
  }

  public static async findById(
    id: string
  ): Promise<DestinationData> {
    const destination = destinations.find(
      item => item.id === id
    );

    if (!destination) {
      throw new Error("Destino no encontrado");
    }

    return destination;
  }

  public static async findByCategory(
    category: string
  ): Promise<DestinationData[]> {
    const normalizedCategory = category
      .trim()
      .toLowerCase();

    return destinations.filter(
      destination =>
        destination.category.toLowerCase() ===
        normalizedCategory
    );
  }
}