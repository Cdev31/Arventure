// 1. Seleccionar la base de datos (Asegúrate que coincida con tu MONGODB_URI)
use('arventure');

// 2. Limpieza de colecciones para evitar duplicados en la demo
db.users.drop();
db.destinations.drop();
db.narrativenodes.drop();
db.routes.drop();
db.travels.drop();
db.interactions.drop();

// 3. IDs Manuales para establecer relaciones precisas
const joyaId = ObjectId();
const tazumalId = ObjectId();
const routeId = ObjectId();
const userId = ObjectId();

// 4. CREAR DESTINOS (Patrimonio de El Salvador)
db.destinations.insertMany([
  {
    _id: joyaId,
    name: "Joya de Cerén",
    location: { lat: 13.824, lng: -89.355 },
    ar_assets: {
      model_url: "https://arventure-assets.s3.amazonaws.com/models/joya_house.glb",
      marker_url: "https://arventure-assets.s3.amazonaws.com/markers/joya.patt",
      scale: [0.5, 0.5, 0.5]
    }
  },
  {
    _id: tazumalId,
    name: "Pirámide del Tazumal",
    location: { lat: 13.979, lng: -89.674 },
    ar_assets: {
      model_url: "https://arventure-assets.s3.amazonaws.com/models/tazumal.glb",
      marker_url: "https://arventure-assets.s3.amazonaws.com/markers/tazumal.patt",
      scale: [1.2, 1.2, 1.2]
    }
  }
]);

// 5. CREAR NODOS NARRATIVOS (Cápsulas de información adaptativa)
db.narrativenodes.insertMany([
  // JOYA DE CERÉN
  {
    destination_id: joyaId,
    target_persona: "historiador",
    topic: "arquitectura",
    content: {
      title: "Resiliencia del Bahareque",
      body_text: "A diferencia de las grandes pirámides, estas casas de tierra reforzada demuestran la ingeniería doméstica que permitió a los mayas sobrevivir a sismos constantes.",
      audio_url: null
    }
  },
  {
    destination_id: joyaId,
    target_persona: "explorador",
    topic: "fotos",
    content: {
      title: "La Ventana de la Historia",
      body_text: "Desde este ángulo, puedes capturar la cocina original con el Volcán de San Salvador de fondo. ¡Usa el filtro 'Vulcánico' en nuestra app!",
      audio_url: null
    }
  },
  // TAZUMAL
  {
    destination_id: tazumalId,
    target_persona: "historiador",
    topic: "batallas",
    content: {
      title: "El Control de Chalchuapa",
      body_text: "Esta pirámide fue el centro de una red comercial militarizada que controlaba el flujo de obsidiana hacia el sur de Mesoamérica.",
      audio_url: null
    }
  },
  {
    destination_id: tazumalId,
    target_persona: "explorador",
    topic: "leyendas",
    content: {
      title: "El Rugido del Jaguar",
      body_text: "Cuenta la leyenda que el chamán del Tazumal podía transformarse en jaguar para vigilar las cosechas desde la cima de esta estructura.",
      audio_url: null
    }
  }
]);

// 6. CREAR RUTA (Plantilla)
db.routes.insertOne({
  _id: routeId,
  title: "Senda de los Ancestros Pipiles",
  base_persona: "historiador",
  stops: [
    { order: 1, destination: joyaId },
    { order: 2, destination: tazumalId }
  ]
});

// 7. CREAR USUARIO DE PRUEBA (Hacker)
db.users.insertOne({
  _id: userId,
  email: "hacker@arventure.com",
  password: "password_seguro_hash", // En app real, usa bcrypt
  persona_profile: "historiador",
  interest_matrix: {
    fotos: 5,
    batallas: 5,
    arquitectura: 5,
    leyendas: 5
  }
});

// 8. CREAR VIAJE ACTIVO (Instancia de la demo)
db.travels.insertOne({
  user: userId,
  route: routeId,
  current_stop_index: 0,
  status: "en_progreso",
  adaptive_logic: {
    preferred_topics: [],
    ignored_topics: []
  },
  createdAt: new Date()
});

print("🚀 ¡Base de datos de Arventure poblada con éxito para la demo!");