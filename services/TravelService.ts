import { Model } from 'mongoose';
import TravelModel, { ITravel } from '../models/Travel';

// HACK PARA SOLUCIONAR TS(2349): 
// Forzamos el tipado del modelo para que TS reconozca las funciones
const Travel = TravelModel as Model<ITravel>;

export class TravelService {
  
  public static async startTravel(userId: string, routeId: string, date?: Date) {
    // Aquí usamos el constructor del modelo importado directamente
    const newTravel = new TravelModel({
      user: userId,
      route: routeId,
      scheduled_date: date || new Date(),
      status: 'en_progreso',
      last_activity: new Date()
    });
    return await newTravel.save();
  }

  public static async sleepTravel(travelId: string) {
    // Usamos el modelo casteado para evitar el error en findById
    const travel = await Travel.findById(travelId);
    if (!travel) throw new Error('Viaje no encontrado');

    travel.status = 'dormido';
    travel.is_paused = true;
    travel.last_activity = new Date();

    return await travel.save();
  }

  public static async resumeTravel(travelId: string) {
    const travel = await Travel.findById(travelId);
    if (!travel) throw new Error('Viaje no encontrado');

    travel.status = 'en_progreso';
    travel.is_paused = false;
    travel.last_activity = new Date();

    return await travel.save();
  }

  public static async nextStop(travelId: string) {
    const travel = await Travel.findById(travelId);
    if (!travel) throw new Error('Viaje no encontrado');

    travel.current_stop_index += 1;
    travel.last_activity = new Date();

    return await travel.save();
  }

  public static async getTravelState(travelId: string) {
    // populate también dará error si no usamos el modelo casteado
    const travel = await Travel.findById(travelId).populate('route');
    if (!travel) throw new Error('Viaje no encontrado');
    return travel;
  }
}