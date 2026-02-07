// Departamentos y ciudades del Perú

export const DEPARTAMENTOS_PERU = [
  "Lima",
  "Arequipa",
  "Cusco",
  "La Libertad",
  "Piura",
  "Lambayeque",
  "Junín",
  "Callao",
  "Ancash",
  "Loreto",
  "Cajamarca",
  "Puno",
  "Ica",
  "San Martín",
  "Huánuco",
  "Ucayali",
  "Ayacucho",
  "Tacna",
  "Amazonas",
  "Apurímac",
  "Huancavelica",
  "Madre de Dios",
  "Moquegua",
  "Pasco",
  "Tumbes",
] as const;

export const CIUDADES_POR_DEPARTAMENTO: Record<string, string[]> = {
  "Lima": [
    "Lima", "Miraflores", "San Isidro", "San Borja", "Surco", 
    "La Molina", "Barranco", "Jesús María", "Lince", "Magdalena",
    "Pueblo Libre", "San Miguel", "Chorrillos", "Los Olivos",
    "San Martín de Porres", "Comas", "Independencia", "Ate",
    "Santa Anita", "La Victoria", "Breña", "Rímac", "El Agustino"
  ],
  "Arequipa": [
    "Arequipa", "Cayma", "Cerro Colorado", "Yanahuara", "Sachaca",
    "José Luis Bustamante y Rivero", "Paucarpata", "Socabaya"
  ],
  "Cusco": [
    "Cusco", "Wanchaq", "Santiago", "San Sebastián", "San Jerónimo"
  ],
  "La Libertad": [
    "Trujillo", "Víctor Larco Herrera", "El Porvenir", "Florencia de Mora"
  ],
  "Piura": [
    "Piura", "Castilla", "Catacaos", "Sullana", "Talara"
  ],
  "Lambayeque": [
    "Chiclayo", "José Leonardo Ortiz", "La Victoria", "Lambayeque"
  ],
  "Junín": [
    "Huancayo", "El Tambo", "Chilca", "Tarma"
  ],
  "Callao": [
    "Callao", "Bellavista", "La Perla", "La Punta", "Carmen de la Legua"
  ],
  "Ancash": [
    "Huaraz", "Chimbote", "Nuevo Chimbote"
  ],
  "Loreto": [
    "Iquitos", "Punchana", "Belén", "San Juan Bautista"
  ],
  "Cajamarca": [
    "Cajamarca", "Baños del Inca", "Jaén"
  ],
  "Puno": [
    "Puno", "Juliaca"
  ],
  "Ica": [
    "Ica", "Chincha Alta", "Pisco", "Nazca"
  ],
  "San Martín": [
    "Tarapoto", "Moyobamba", "Rioja"
  ],
  "Huánuco": [
    "Huánuco", "Amarilis", "Pillco Marca"
  ],
  "Ucayali": [
    "Pucallpa", "Callería", "Yarinacocha"
  ],
  "Ayacucho": [
    "Ayacucho", "San Juan Bautista", "Carmen Alto"
  ],
  "Tacna": [
    "Tacna", "Alto de la Alianza", "Ciudad Nueva"
  ],
  "Amazonas": [
    "Chachapoyas", "Bagua", "Bagua Grande"
  ],
  "Apurímac": [
    "Abancay", "Andahuaylas"
  ],
  "Huancavelica": [
    "Huancavelica", "Ascensión"
  ],
  "Madre de Dios": [
    "Puerto Maldonado", "Tambopata"
  ],
  "Moquegua": [
    "Moquegua", "Ilo"
  ],
  "Pasco": [
    "Cerro de Pasco", "Yanacancha"
  ],
  "Tumbes": [
    "Tumbes", "Corrales", "Zarumilla"
  ],
};

export type DepartamentoPeru = typeof DEPARTAMENTOS_PERU[number];
