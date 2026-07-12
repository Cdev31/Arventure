import Destination from '../models/Destination';

export class DestinationService {
  
  public static async findAll() {
    return await Destination.find();
  }

  public static async findById(id: string) {
    const destination = await Destination.findById(id);
    if (!destination) throw new Error('Destino no encontrado');
    return destination;
  }

  public static async findByCategory(category: string) {
    return await Destination.find({ category });
  }
}