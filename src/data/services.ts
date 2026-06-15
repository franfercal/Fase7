import { Sofa, KeyRound, Wrench } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: 'Sofa' | 'KeyRound' | 'Wrench';
  details: string[];
}

export const services: Service[] = [
  {
    id: "muebles-medida",
    title: "Muebles a Medida",
    description: "Diseño y fabricación de mobiliario exclusivo adaptado a las dimensiones de tu hogar y estilo de vida.",
    iconName: "Sofa",
    details: [
      "Mesas de comedor y centros a medida",
      "Alacenas, librerías y armarios empotrados",
      "Mobiliario de cocina y baño de gama alta",
      "Selección personalizada de maderas nobles nacionales e importadas"
    ]
  },
  {
    id: "restauracion",
    title: "Restauración de Muebles",
    description: "Recuperación de piezas antiguas y mobiliario de época empleando técnicas tradicionales no invasivas.",
    iconName: "Wrench",
    details: [
      "Tratamiento contra xilófagos (carcoma, termita)",
      "Lustrado a muñequilla con goma laca artesanal",
      "Reconstrucción de piezas faltantes y talla manual",
      "Consolidación de estructuras debilitadas sin alterar el original"
    ]
  },
  {
    id: "carpinteria-estructural",
    title: "Carpintería Estructural",
    description: "Estructuras de madera de gran envergadura para interiores y exteriores con acabados de alta resistencia.",
    iconName: "KeyRound",
    details: [
      "Vigas vistas decorativas y estructurales",
      "Escaleras de madera suspendidas y autoportantes",
      "Pérgolas, cenadores y tarimas de exterior",
      "Reformas de lofts con integraciones de paneles acústicos"
    ]
  }
];
