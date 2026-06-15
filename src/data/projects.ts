export interface Project {
  slug: string;
  title: string;
  summary: string;
  description: string;
  image: string;
  materials: string[];
  category: string;
  dimensions: string;
}

export const projects: Project[] = [
  {
    slug: "mesa-roble-macizo",
    title: "Mesa de Roble Macizo",
    summary: "Una majestuosa mesa de comedor de madera de roble europeo macizo fabricada a mano con un acabado aceitado natural.",
    description: "Esta mesa de comedor es una obra de arte funcional. Seleccionamos cuidadosamente tablones de roble europeo de crecimiento lento con nudos hermosos y vetas pronunciadas. Ensamblada mediante juntas tradicionales de caja y espiga para garantizar una estabilidad estructural eterna. El acabado se realizó con una mezcla de aceites naturales y ceras vegetales que protegen la madera a la vez que resaltan la textura y calidez natural de la veta sin crear películas artificiales.",
    image: "/images/mesa-roble.png",
    materials: ["Madera de roble europeo", "Aceite natural ecológico", "Cera de abejas"],
    category: "Muebles a medida",
    dimensions: "220cm x 100cm x 76cm"
  },
  {
    slug: "reforma-loft",
    title: "Reforma Integral de Loft",
    summary: "Integración de elementos de madera estructurales y decorativos en un loft de diseño industrial.",
    description: "Para este proyecto, diseñamos e instalamos una imponente escalera flotante de peldaños macizos empotrados en una viga de acero, con barandilla integrada. Además, revestimos una pared de doble altura con paneles de nogal americano texturizado y restauramos las vigas de pino Oregón originales expuestas en el techo. El resultado es un equilibrio perfecto entre la frialdad del metal y el hormigón, y la calidez natural del diseño en madera fina.",
    image: "/images/reforma-loft.png",
    materials: ["Nogal Americano", "Pino Oregón", "Acero texturizado", "Barniz ultramate de alta resistencia"],
    category: "Carpintería estructural",
    dimensions: "Área de intervención: 85m²"
  },
  {
    slug: "alacena-rustica",
    title: "Alacena Rústica de Almacenaje",
    summary: "Mueble vajillero de estilo provenzal elaborado en madera de castaño recuperada.",
    description: "Inspirada en las cocinas tradicionales de campo, esta alacena rústica combina el encanto antiguo con la practicidad moderna. Construida con castaño antiguo recuperado de vigas de demolición, cada grieta y marca del pasado fue conservada y pulida con cuidado. Cuenta con puertas superiores acristaladas con bisagras de forja artesanal hechas a medida y cajones con guías amortiguadas de última generación ocultas bajo la madera.",
    image: "/images/alacena-rustica.png",
    materials: ["Madera de castaño recuperada", "Cristal soplado artesanal", "Herrajes de hierro de forja", "Pátina de cera natural"],
    category: "Muebles a medida",
    dimensions: "160cm x 45cm x 210cm"
  },
  {
    slug: "pergola-jardin",
    title: "Pérgola de Exterior y Cenador",
    summary: "Estructura exterior autoportante construida con madera de abeto laminado tratado para intemperie.",
    description: "Diseño y montaje de una pérgola de exterior diseñada para crear un comedor de verano. Empleamos madera de abeto laminado de sección gruesa con un tratamiento en autoclave clase IV y un recubrimiento lasur protector contra la radiación UV e inclemencias meteorológicas. El ensamblaje de la viga principal con los pilares fue tallado a media madera clásica, sin tornillería vista, garantizando una estética limpia y una resistencia superior contra el viento y la humedad.",
    image: "/images/pergola-jardin.png",
    materials: ["Madera de abeto laminado", "Tornillería inoxidable oculta", "Lasur protector hidrófugo y anti-UV"],
    category: "Carpintería de exterior",
    dimensions: "400cm x 350cm x 260cm"
  }
];

export async function getProjects(): Promise<Project[]> {
  return projects;
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  return projects.find((p) => p.slug === slug);
}
