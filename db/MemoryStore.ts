export type PersonaProfile =
  | "explorador"
  | "historiador";

export type NarrativeTopic =
  | "fotos"
  | "batallas"
  | "arquitectura"
  | "leyendas";

export interface DestinationData {
  id: string;
  name: string;
  category: string;

  location: {
    lat: number;
    lng: number;
  };

  ar_assets: {
    model_url: string;
    marker_url: string;
    scale: number[];
  };
}

export interface RouteStopData {
  order: number;
  destinationId: string;
}

export interface RouteData {
  id: string;
  title: string;
  base_persona: PersonaProfile;
  stops: RouteStopData[];
}

export interface NarrativeNodeData {
  id: string;
  destinationId: string;
  target_persona: PersonaProfile;
  topic: NarrativeTopic;
  order: number;

  content: {
    title: string;
    body_text: string;
    audio_url?: string;
  };
}

export interface TravelData {
  id: string;
  userId: string;
  routeId: string;
  current_stop_index: number;

  current_node_id?: string;
  visited_node_ids: string[];

  status:
    | "en_progreso"
    | "completado"
    | "dormido";

  scheduled_date: Date;
  is_paused: boolean;

  adaptive_logic: {
    preferred_topics: NarrativeTopic[];
    ignored_topics: NarrativeTopic[];
  };

  last_activity: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface InteractionData {
  id: string;
  travelId: string;
  nodeId: string;
  dwell_time: number;

  threshold_result:
    | "ignorado"
    | "neutro"
    | "interes";

  createdAt: Date;
}

export const travels: TravelData[] = [];
export const interactions: InteractionData[] = [];

/*
 * Datos estáticos de la aplicación.
 * Puedes agregar aquí todos los destinos, rutas y nodos.
 */

/*
 * Las coordenadas internas son aproximadas para la demostración.
 * Después pueden sustituirse por coordenadas GPS tomadas dentro del parque.
 */

export const destinations: DestinationData[] = [
  {
    id: "joya-ceren-centro-interpretacion",
    name: "Centro de interpretación de Joya de Cerén",
    category: "museo",
    location: {
      lat: 13.8275,
      lng: -89.36917
    },
    ar_assets: {
      model_url: "/assets/ar/joya-ceren/general.glb",
      marker_url: "/assets/markers/joya-ceren-general.png",
      scale: [1, 1, 1]
    }
  },
  {
    id: "joya-ceren-complejo-domestico",
    name: "Complejo doméstico maya",
    category: "vivienda",
    location: {
      lat: 13.8276,
      lng: -89.36908
    },
    ar_assets: {
      model_url: "/assets/ar/joya-ceren/vivienda-maya.glb",
      marker_url: "/assets/markers/vivienda-maya.png",
      scale: [1, 1, 1]
    }
  },
  {
    id: "joya-ceren-campos-cultivo",
    name: "Campos de cultivo",
    category: "agricultura",
    location: {
      lat: 13.8277,
      lng: -89.3692
    },
    ar_assets: {
      model_url: "/assets/ar/joya-ceren/campos-cultivo.glb",
      marker_url: "/assets/markers/campos-cultivo.png",
      scale: [1, 1, 1]
    }
  },
  {
    id: "joya-ceren-temazcal",
    name: "Temazcal o baño de vapor",
    category: "ritual",
    location: {
      lat: 13.82743,
      lng: -89.36904
    },
    ar_assets: {
      model_url: "/assets/ar/joya-ceren/temazcal.glb",
      marker_url: "/assets/markers/temazcal.png",
      scale: [1, 1, 1]
    }
  },
  {
    id: "joya-ceren-plaza-comunitaria",
    name: "Área comunitaria y religiosa",
    category: "comunitario",
    location: {
      lat: 13.82737,
      lng: -89.36925
    },
    ar_assets: {
      model_url: "/assets/ar/joya-ceren/plaza-comunitaria.glb",
      marker_url: "/assets/markers/plaza-comunitaria.png",
      scale: [1, 1, 1]
    }
  }
];
export const routes: RouteData[] = [
  {
    id: "ruta-historiador-joya-ceren",
    title: "El camino del historiador",
    base_persona: "historiador",
    stops: [
      {
        order: 1,
        destinationId: "joya-ceren-centro-interpretacion"
      },
      {
        order: 2,
        destinationId: "joya-ceren-complejo-domestico"
      },
      {
        order: 3,
        destinationId: "joya-ceren-campos-cultivo"
      },
      {
        order: 4,
        destinationId: "joya-ceren-plaza-comunitaria"
      },
      {
        order: 5,
        destinationId: "joya-ceren-temazcal"
      }
    ]
  },
  {
    id: "ruta-explorador-joya-ceren",
    title: "La aldea detenida en el tiempo",
    base_persona: "explorador",
    stops: [
      {
        order: 1,
        destinationId: "joya-ceren-centro-interpretacion"
      },
      {
        order: 2,
        destinationId: "joya-ceren-campos-cultivo"
      },
      {
        order: 3,
        destinationId: "joya-ceren-complejo-domestico"
      },
      {
        order: 4,
        destinationId: "joya-ceren-temazcal"
      },
      {
        order: 5,
        destinationId: "joya-ceren-plaza-comunitaria"
      }
    ]
  }
];
export const narrativeNodes: NarrativeNodeData[] = [
  /*
   * CENTRO DE INTERPRETACIÓN
   */

  {
    id: "historiador-introduccion-historia",
    destinationId: "joya-ceren-centro-interpretacion",
    target_persona: "historiador",
    topic: "fotos",
    order: 1,
    content: {
      title: "Una aldea descubierta bajo la ceniza",
      body_text:
        "Joya de Cerén fue descubierta accidentalmente en 1976 durante trabajos de construcción. Bajo las capas de ceniza aparecieron estructuras de tierra, utensilios y espacios domésticos que permanecían en sus lugares originales.",
      audio_url: "/assets/audio/historiador/descubrimiento.mp3"
    }
  },
  {
    id: "historiador-patrimonio-mundial",
    destinationId: "joya-ceren-centro-interpretacion",
    target_persona: "historiador",
    topic: "arquitectura",
    order: 2,
    content: {
      title: "Patrimonio Mundial",
      body_text:
        "El sitio fue inscrito como Patrimonio Mundial en 1993. Su valor no se encuentra únicamente en sus construcciones, sino en el conjunto formado por viviendas, bodegas, espacios comunitarios, cultivos y objetos cotidianos.",
      audio_url: "/assets/audio/historiador/patrimonio.mp3"
    }
  },
  {
    id: "explorador-aldea-congelada",
    destinationId: "joya-ceren-centro-interpretacion",
    target_persona: "explorador",
    topic: "leyendas",
    order: 1,
    content: {
      title: "La Pompeya de América",
      body_text:
        "Estás por entrar en una aldea que permaneció escondida durante siglos. La ceniza volcánica cubrió sus casas, herramientas y alimentos, convirtiendo el lugar en una ventana hacia la vida maya.",
      audio_url: "/assets/audio/explorador/pompeya-america.mp3"
    }
  },
  {
    id: "explorador-erupcion",
    destinationId: "joya-ceren-centro-interpretacion",
    target_persona: "explorador",
    topic: "batallas",
    order: 2,
    content: {
      title: "La verdadera amenaza",
      body_text:
        "La aldea no fue destruida por una batalla entre ejércitos. Su historia cambió por la fuerza de la naturaleza cuando la erupción de Loma Caldera obligó a sus habitantes a abandonar rápidamente el lugar.",
      audio_url: "/assets/audio/explorador/erupcion.mp3"
    }
  },

  /*
   * COMPLEJO DOMÉSTICO
   */

  {
    id: "historiador-organizacion-vivienda",
    destinationId: "joya-ceren-complejo-domestico",
    target_persona: "historiador",
    topic: "arquitectura",
    order: 1,
    content: {
      title: "La organización del hogar",
      body_text:
        "Los espacios domésticos estaban organizados en diferentes construcciones. Las viviendas, cocinas y bodegas cumplían funciones particulares y formaban conjuntos relacionados con la vida de cada familia.",
      audio_url: "/assets/audio/historiador/organizacion-hogar.mp3"
    }
  },
  {
    id: "historiador-objetos-cotidianos",
    destinationId: "joya-ceren-complejo-domestico",
    target_persona: "historiador",
    topic: "fotos",
    order: 2,
    content: {
      title: "Objetos en su lugar original",
      body_text:
        "La ceniza conservó vasijas, herramientas agrícolas, recipientes con alimentos y petates. La posición de estos objetos permite interpretar cómo se utilizaban los diferentes espacios de la vivienda.",
      audio_url: "/assets/audio/historiador/objetos-cotidianos.mp3"
    }
  },
  {
    id: "explorador-casa-maya",
    destinationId: "joya-ceren-complejo-domestico",
    target_persona: "explorador",
    topic: "arquitectura",
    order: 1,
    content: {
      title: "Entra en una casa maya",
      body_text:
        "Imagina las paredes cubiertas de tierra, el techo de materiales vegetales y los utensilios distribuidos alrededor. No estás frente a un palacio, sino ante el hogar de una familia que trabajaba y vivía en esta aldea.",
      audio_url: "/assets/audio/explorador/casa-maya.mp3"
    }
  },
  {
    id: "explorador-ultima-jornada",
    destinationId: "joya-ceren-complejo-domestico",
    target_persona: "explorador",
    topic: "leyendas",
    order: 2,
    content: {
      title: "Una jornada interrumpida",
      body_text:
        "Los utensilios quedaron donde habían sido utilizados. Las vasijas, herramientas y espacios domésticos parecen esperar el regreso de sus habitantes, pero la aldea quedó detenida en aquel momento.",
      audio_url: "/assets/audio/explorador/jornada-interrumpida.mp3"
    }
  },

  /*
   * CAMPOS DE CULTIVO
   */

  {
    id: "historiador-agricultura",
    destinationId: "joya-ceren-campos-cultivo",
    target_persona: "historiador",
    topic: "arquitectura",
    order: 1,
    content: {
      title: "El paisaje agrícola",
      body_text:
        "Las investigaciones encontraron áreas de cultivo asociadas con las viviendas. El paisaje incluía maíz, hierbas, agave y árboles frutales, mostrando que la agricultura formaba parte central de la organización de la aldea.",
      audio_url: "/assets/audio/historiador/agricultura.mp3"
    }
  },
  {
    id: "historiador-alimentacion",
    destinationId: "joya-ceren-campos-cultivo",
    target_persona: "historiador",
    topic: "fotos",
    order: 2,
    content: {
      title: "Evidencias de alimentación",
      body_text:
        "Los restos vegetales y los recipientes conservados permiten relacionar los cultivos con la preparación y almacenamiento de alimentos. Esta evidencia ayuda a reconstruir la economía doméstica de la comunidad.",
      audio_url: "/assets/audio/historiador/alimentacion.mp3"
    }
  },
  {
    id: "explorador-caminar-cultivos",
    destinationId: "joya-ceren-campos-cultivo",
    target_persona: "explorador",
    topic: "fotos",
    order: 1,
    content: {
      title: "Camina entre los cultivos",
      body_text:
        "A tu alrededor habría plantas de maíz, hierbas y árboles frutales. Cada familia dependía de estos espacios para obtener alimentos, fibras y materiales utilizados durante su vida cotidiana.",
      audio_url: "/assets/audio/explorador/cultivos.mp3"
    }
  },
  {
    id: "explorador-desafio-agricola",
    destinationId: "joya-ceren-campos-cultivo",
    target_persona: "explorador",
    topic: "batallas",
    order: 2,
    content: {
      title: "La batalla cotidiana",
      body_text:
        "La mayor lucha de esta comunidad no ocurría en un campo de guerra. Era el esfuerzo diario por cultivar la tierra, conservar los alimentos y adaptarse a un entorno marcado por la actividad volcánica.",
      audio_url: "/assets/audio/explorador/batalla-cotidiana.mp3"
    }
  },

  /*
   * TEMAZCAL
   */

  {
    id: "historiador-temazcal-arquitectura",
    destinationId: "joya-ceren-temazcal",
    target_persona: "historiador",
    topic: "arquitectura",
    order: 1,
    content: {
      title: "El baño de vapor",
      body_text:
        "Entre las estructuras identificadas se encuentra un baño de vapor o temazcal. Su construcción y distribución evidencian conocimientos sobre el uso del calor, el agua y los materiales de tierra.",
      audio_url: "/assets/audio/historiador/temazcal.mp3"
    }
  },
  {
    id: "historiador-temazcal-comunidad",
    destinationId: "joya-ceren-temazcal",
    target_persona: "historiador",
    topic: "leyendas",
    order: 2,
    content: {
      title: "Más que un baño",
      body_text:
        "El temazcal pudo estar relacionado con prácticas de higiene, salud y convivencia. Su presencia demuestra que la vida de la aldea incluía espacios especializados, además de viviendas y áreas de trabajo.",
      audio_url: "/assets/audio/historiador/temazcal-comunidad.mp3"
    }
  },
  {
    id: "explorador-vapor",
    destinationId: "joya-ceren-temazcal",
    target_persona: "explorador",
    topic: "fotos",
    order: 1,
    content: {
      title: "El vapor dentro de la estructura",
      body_text:
        "La reconstrucción aumentada te permite observar cómo habría funcionado este espacio cerrado. Imagina el calor, el vapor y la oscuridad mientras los habitantes utilizaban el temazcal.",
      audio_url: "/assets/audio/explorador/vapor.mp3"
    }
  },
  {
    id: "explorador-secretos-temazcal",
    destinationId: "joya-ceren-temazcal",
    target_persona: "explorador",
    topic: "leyendas",
    order: 2,
    content: {
      title: "Los secretos del temazcal",
      body_text:
        "Aunque muchas de sus prácticas exactas no pueden observarse directamente, la estructura conserva pistas sobre el cuidado del cuerpo y la convivencia dentro de la comunidad.",
      audio_url: "/assets/audio/explorador/secretos-temazcal.mp3"
    }
  },

  /*
   * ÁREA COMUNITARIA Y RELIGIOSA
   */

  {
    id: "historiador-edificio-publico",
    destinationId: "joya-ceren-plaza-comunitaria",
    target_persona: "historiador",
    topic: "arquitectura",
    order: 1,
    content: {
      title: "La organización comunitaria",
      body_text:
        "Junto a la plaza se identificó un edificio público de mayor tamaño. Su ubicación y características indican que la aldea poseía espacios destinados a actividades colectivas.",
      audio_url: "/assets/audio/historiador/edificio-publico.mp3"
    }
  },
  {
    id: "historiador-practicas-religiosas",
    destinationId: "joya-ceren-plaza-comunitaria",
    target_persona: "historiador",
    topic: "leyendas",
    order: 2,
    content: {
      title: "Espacios religiosos",
      body_text:
        "En el sector comunitario se encontraron edificios relacionados con celebraciones colectivas y con las actividades de una figura religiosa o chamán. Estos espacios muestran la dimensión espiritual de la aldea.",
      audio_url: "/assets/audio/historiador/espacios-religiosos.mp3"
    }
  },
  {
    id: "explorador-reunion-comunidad",
    destinationId: "joya-ceren-plaza-comunitaria",
    target_persona: "explorador",
    topic: "fotos",
    order: 1,
    content: {
      title: "El corazón de la comunidad",
      body_text:
        "Imagina a los habitantes reuniéndose en este espacio. Aquí la aldea dejaba de ser un conjunto de hogares separados y se convertía en una comunidad organizada.",
      audio_url: "/assets/audio/explorador/corazon-comunidad.mp3"
    }
  },
  {
    id: "explorador-historia-sin-reyes",
    destinationId: "joya-ceren-plaza-comunitaria",
    target_persona: "explorador",
    topic: "batallas",
    order: 2,
    content: {
      title: "Una historia sin reyes ni guerreros",
      body_text:
        "Muchos sitios mayas cuentan historias de gobernantes y conflictos. Joya de Cerén conserva algo distinto: la vida de agricultores, artesanos y familias cuya rutina también formó parte de la historia.",
      audio_url: "/assets/audio/explorador/historia-cotidiana.mp3"
    }
  }
];
