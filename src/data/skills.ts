/**
 * Tecnología representada como un cuerpo del sistema de «Mis habilidades».
 */
export interface Skill {
  /** Nombre visible de la tecnología. */
  name: string;
  /** Icono de Astro Icon, con el formato `colección:nombre`. */
  icon: string;
  /** Color oficial de la marca: es ajeno a la paleta del sitio a propósito. */
  color: string;
  /** Usa el icono oscuro, para marcas cuyo color es demasiado claro para el blanco. */
  darkIcon?: boolean;
  /** Para qué se utiliza la tecnología. */
  usage: string;
  /** Cómo se integra con el resto del sistema. */
  integration: string;
}

/** Tecnología principal, situada en el centro del sistema. */
export const coreSkill: Skill = {
  name: 'TypeScript',
  icon: 'simple-icons:typescript',
  color: '#3178c6',
  usage:
    'Es el lenguaje con el que pienso y construyo mis proyectos: interfaces, servidores y herramientas parten de aquí.',
  integration:
    'Une todo el sistema. Da tipos a React, Next.js, Astro y NestJS, y define los contratos con los que hablo con Python, .NET y las bases de datos. Así, un error se detecta antes de ejecutar el código.',
};

/**
 * Tecnologías de cada órbita, de la interior a la exterior.
 *
 * Al añadir o quitar una tecnología hay que actualizar también los ángulos de su
 * órbita en `SkillsOrbits.astro`, que evitan que los planetas queden alineados.
 */
export const skillOrbits: Skill[][] = [
  [
    {
      name: 'React',
      icon: 'simple-icons:react',
      color: '#61dafb',
      darkIcon: true,
      usage: 'Interfaces interactivas construidas con componentes reutilizables.',
      integration:
        'Tipo props, estado y hooks con TypeScript, y lo uso dentro de Next.js o como islas en Astro.',
    },
    {
      name: 'NestJS',
      icon: 'simple-icons:nestjs',
      color: '#e0234e',
      usage: 'API y servicios de backend con una arquitectura modular.',
      integration:
        'Comparte lenguaje con el frontend: DTO, módulos y servicios se escriben en TypeScript.',
    },
    // La marca de Next.js es negra: se usa su versión blanca para fondos oscuros.
    {
      name: 'Next.js',
      icon: 'simple-icons:nextdotjs',
      color: '#ffffff',
      darkIcon: true,
      usage: 'Aplicaciones web completas con React y renderizado en el servidor.',
      integration:
        'TypeScript tipa rutas, componentes y datos; se conecta con mis API y bases de datos.',
    },
    {
      name: 'Astro',
      icon: 'simple-icons:astro',
      color: '#bc52ee',
      usage: 'Sitios rápidos y centrados en el contenido, como este portafolio.',
      integration:
        'Valido el contenido con esquemas tipados y añado React solo donde hace falta interacción.',
    },
  ],
  [
    {
      name: 'Python',
      icon: 'simple-icons:python',
      color: '#3776ab',
      usage: 'Cálculo científico, análisis de datos y simulaciones.',
      integration:
        'Resuelve la parte numérica y entrega los resultados a mis interfaces en TypeScript mediante una API.',
    },
    {
      name: 'Tailwind CSS',
      icon: 'simple-icons:tailwindcss',
      color: '#06b6d4',
      darkIcon: true,
      usage: 'Interfaces responsive y sistemas de diseño consistentes.',
      integration:
        'Un mismo conjunto de tokens da estilo a los componentes de Astro, React y Next.js.',
    },
    {
      name: '.NET',
      icon: 'simple-icons:dotnet',
      color: '#512bd4',
      usage: 'Servicios de backend y API robustas con C#.',
      integration:
        'Expone contratos OpenAPI que puedo convertir en tipos de TypeScript para el cliente.',
    },
    {
      name: 'FastAPI',
      icon: 'simple-icons:fastapi',
      color: '#009688',
      usage: 'API ligeras y rápidas para servicios escritos en Python.',
      integration:
        'Es el puente entre mis modelos en Python y el frontend en TypeScript, con OpenAPI como contrato.',
    },
  ],
  [
    {
      name: 'PostgreSQL',
      icon: 'simple-icons:postgresql',
      color: '#4169e1',
      usage: 'Datos relacionales, consultas complejas e integridad.',
      integration:
        'Guarda la información de mis backends, que la entregan ya tipada a la interfaz.',
    },
    {
      name: 'Claude',
      icon: 'simple-icons:claude',
      color: '#d97757',
      usage: 'Asistente de IA para explorar ideas, programar y revisar código.',
      integration:
        'Me acompaña en el desarrollo; los tipos de TypeScript ayudan a comprobar lo que propone.',
    },
    {
      name: 'MongoDB',
      icon: 'simple-icons:mongodb',
      color: '#47a248',
      usage: 'Documentos flexibles para datos sin una estructura fija.',
      integration:
        'Lo conecto a servicios en Node.js y describo la forma de cada documento con TypeScript.',
    },
    {
      name: 'Git',
      icon: 'simple-icons:git',
      color: '#f05032',
      usage: 'Control de versiones y trabajo ordenado por ramas.',
      integration:
        'Reúne el historial de todo el sistema, del frontend en TypeScript a los servicios en Python.',
    },
    {
      name: 'Node.js',
      icon: 'simple-icons:nodedotjs',
      color: '#5fa04e',
      usage: 'Entorno para ejecutar servidores, scripts y herramientas de desarrollo.',
      integration:
        'Es el motor de mis proyectos en TypeScript: sobre él funcionan NestJS, Next.js y la compilación de Astro.',
    },
  ],
];
