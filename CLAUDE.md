# CLAUDE.md — Guía de arquitectura y desarrollo

@AGENTS.md

## 1. Filosofía del proyecto

El proyecto debe desarrollarse siguiendo estos principios:

- **Atomicidad:** componentes pequeños, específicos y con responsabilidades bien definidas.
- **Reutilización:** evitar duplicación de código mediante componentes y funciones reutilizables.
- **Modularidad:** separar responsabilidades y mantener una estructura organizada.
- **Simplicidad:** evitar abstracciones, patrones o capas innecesarias.
- **Mantenibilidad:** priorizar código fácil de comprender, modificar y extender.
- **Rendimiento:** evitar JavaScript y dependencias innecesarias.
- **Consistencia:** mantener convenciones uniformes en todo el proyecto.

No sacrificar la calidad arquitectónica por implementar funcionalidades rápidamente.

## 2. Arquitectura tecnológica

El proyecto utiliza:

- **Astro:** framework principal para estructura, páginas, layouts y renderizado.
- **React:** exclusivamente para componentes que requieran interactividad compleja.
- **Astro Islands:** arquitectura para hidratar componentes interactivos únicamente cuando sea necesario.
- **TypeScript:** lenguaje principal para la lógica de programación.
- **Tailwind CSS:** sistema principal de estilos.
- **CSS personalizado:** para estilos específicos que justifiquen reglas independientes.

Astro debe ser la tecnología predominante. No convertir innecesariamente el proyecto en una aplicación React.

## 3. Estructura del proyecto

Respetar la siguiente organización:

```text
src/
├── assets/              # Imágenes y recursos procesados por Astro
├── components/
│   ├── ui/              # Componentes reutilizables de interfaz
│   ├── react/           # Componentes interactivos de React
│   └── sections/        # Secciones de páginas y landing pages
├── content/             # Colecciones tipadas
│   ├── projects/
│   ├── blog/
│   └── testimonials/
├── data/                # Datos y constantes globales
│   ├── site.ts
│   └── navigation.ts
├── layouts/             # Layouts compartidos
├── pages/               # Rutas y páginas
├── styles/
│   ├── global.css       # Tailwind y estilos globales
│   ├── tokens.css       # Variables y tokens de diseño
│   └── utilities.css    # Utilidades CSS personalizadas
└── content.config.ts    # Esquemas y configuración de colecciones

public/                  # Recursos estáticos sin procesar
astro.config.mjs         # Configuración e integraciones
```

La estructura puede ampliarse cuando exista una necesidad real, pero no debe modificarse arbitrariamente.

## 4. Atomicidad y reutilización

- Cada componente debe tener una responsabilidad clara y específica.
- Evitar componentes excesivamente grandes o monolíticos.
- Dividir componentes cuando tengan responsabilidades independientes.
- Extraer elementos visuales repetidos a componentes reutilizables.
- Evitar repetir lógica de negocio.
- Mantener las funciones pequeñas y enfocadas.
- Evitar crear componentes para elementos triviales cuando no aporten reutilización, claridad o separación de responsabilidades.
- No crear abstracciones prematuras.

Antes de implementar un componente nuevo, comprobar si ya existe uno que pueda reutilizarse.

## 5. Convenciones de Astro y React

- Utilizar componentes Astro para elementos estáticos y estructurales.
- Utilizar React únicamente cuando la interactividad lo justifique.
- Aplicar directivas de hidratación (`client:load`, `client:idle`, `client:visible`, etc.) según las necesidades reales del componente.
- Evitar hidratar componentes que no lo necesiten.
- Mantener separada la lógica interactiva de la estructura visual.
- Reutilizar el sistema de diseño y los tokens visuales entre Astro y React.
- No introducir dependencias adicionales sin autorización.

## 6. Sistema de estilos: Tailwind CSS y CSS

Tailwind será el sistema principal de estilos.

### global.css

Debe centralizar:
- Importación y configuración de Tailwind.
- Estilos globales.
- Normalización y estilos base.
- Reglas generales del documento.

### tokens.css

Debe centralizar los valores compartidos del sistema de diseño:
- Colores.
- Tipografía.
- Espaciados.
- Radios y bordes.
- Sombras.
- Variables de diseño.

### utilities.css

Reservado para utilidades CSS personalizadas que no estén resueltas adecuadamente por Tailwind.

### CSS por componente

- Los componentes pueden tener archivos CSS individuales cuando sus estilos específicos lo justifiquen.
- Mantener los archivos CSS junto al componente correspondiente.
- Priorizar Tailwind para estilos convencionales.
- Utilizar CSS encapsulado de Astro cuando resulte suficiente.
- Evitar crear archivos CSS individuales innecesarios.
- No duplicar reglas entre componentes.
- Evitar selectores globales innecesarios.
- Evitar `!important` como solución habitual a problemas de especificidad.
- Mantener consistencia visual mediante los tokens de diseño.

La decisión entre Tailwind y CSS personalizado debe favorecer la legibilidad y mantenibilidad.

### 6.1. Paleta de colores y sistema visual

La identidad visual del portafolio debe utilizar exclusivamente la siguiente paleta como base del sistema de diseño.

Los colores están definidos en `src/styles/tokens.css` (importado desde `global.css`), utilizando la configuración de tema de Tailwind CSS v4:

```css
@theme {
  /* Fondos */
  --color-void: #100d24;
  --color-deep: #151126;
  --color-surface: #211638;
  --color-surface-hover: #29203f;

  /* Escala violeta */
  --color-nebula-50: #f5f0ff;
  --color-nebula-300: #c4a5f5;
  --color-nebula-400: #a77af3;
  --color-nebula-500: #8956f6;
  --color-nebula-600: #7048e8;
  --color-nebula-700: #542b75;
  --color-nebula-900: #2e1947;

  /* Acentos luminosos */
  --color-magenta-glow: #d34ceb;
  --color-star-cyan: #62b8e8;
  --color-astro-orange: #e7a15f;

  /* Tonos astronómicos */
  --color-starlight: #ffe49a;
  --color-cosmic-gold: #e9b96f;
  --color-astronaut-white: #f4f1ec;

  /* Texto */
  --color-text-primary: #ffffff;
  --color-text-secondary: #c4bed2;
  --color-text-muted: #a9a2bc;

  /* Bordes */
  --color-outline: #51465f;
}
```

Gradientes oficiales (variables en `tokens.css`, utilidades en `utilities.css`):

- `bg-gradient-primary` (`--gradient-primary`): `nebula-600 → magenta-glow`, 90°. Botones y CTAs.
- `text-gradient` (`--gradient-heading`): `nebula-500 → magenta-glow`, 90°. Títulos destacados.
- `bg-gradient-decorative` (`--gradient-decorative`): `nebula-700 → nebula-500 → magenta-glow`, 135°. Uso decorativo puntual.

#### Reglas de utilización

- `void`: fondo principal del sitio.
- `deep`: navbar, fondos secundarios y secciones diferenciadas.
- `surface`: tarjetas, paneles y contenedores.
- `surface-hover`: estados hover de elementos interactivos.
- `nebula-*`: elementos principales, botones, enlaces y detalles de identidad visual.
- `magenta-glow`: acentos, iluminación y efectos decorativos.
- `star-cyan`: detalles complementarios y elementos destacados.
- `astro-orange`: acentos puntuales y elementos que requieran contraste cromático.
- `starlight`: estrellas y puntos luminosos.
- `cosmic-gold`: planetas, anillos y detalles decorativos.
- `astronaut-white`: ilustraciones y elementos claros.
- `outline`: bordes y separadores.
- `text-primary`: títulos y contenido principal.
- `text-secondary`: descripciones y contenido secundario.
- `text-muted`: metadatos y elementos de menor jerarquía visual.

#### Restricciones visuales

1. No introducir colores fuera de la paleta sin autorización.
2. Evitar utilizar todos los colores de acento simultáneamente.
3. Mantener una jerarquía visual clara.
4. Priorizar los fondos oscuros y los tonos púrpura como identidad dominante.
5. Utilizar los colores brillantes con moderación para conservar su impacto.
6. Garantizar contraste y legibilidad en todos los componentes.
7. Evitar efectos de glow, gradientes y sombras excesivos.
8. Mantener consistencia cromática entre componentes Astro y React.

#### Identidad visual

El portafolio debe transmitir una estética inspirada en el espacio profundo, la astronomía y la tecnología.

La interfaz debe sentirse moderna, elegante y científica, sin caer en una apariencia recargada o excesivamente futurista.

La paleta debe funcionar como un sistema de diseño compartido por todas las páginas, componentes y secciones.

## 7. TypeScript y calidad del código

- Utilizar TypeScript de forma estricta.
- Evitar `any`; utilizar tipos explícitos y seguros.
- Definir interfaces y tipos cuando aporten claridad.
- Evitar conversiones de tipos innecesarias.
- Mantener las funciones pequeñas y predecibles.
- Gestionar correctamente errores y estados excepcionales.
- Evitar código muerto, variables sin uso y duplicación.
- Mantener una nomenclatura descriptiva.

## 8. Documentación obligatoria mediante TSDoc

Todo componente, función y hook debe estar documentado utilizando comentarios con formato TSDoc.

Esto incluye:
- Componentes Astro.
- Componentes React.
- Funciones auxiliares.
- Hooks personalizados.
- Funciones de utilidad.
- Lógica reutilizable.
- Interfaces y tipos públicos cuando sea necesario explicar su propósito.

La documentación debe explicar:

- **Descripción:** qué hace y cuál es su responsabilidad.
- **Parámetros (`@param`):** qué recibe y para qué sirve.
- **Retorno (`@returns`):** qué devuelve, cuando corresponda.
- **Efectos o comportamiento:** efectos secundarios, estados modificados o consideraciones importantes, cuando existan.

Ejemplo:

```ts
/**
 * Calcula el precio final aplicando un porcentaje de descuento.
 *
 * @param price - Precio original del producto.
 * @param discount - Porcentaje de descuento que se aplicará.
 * @returns Precio final después de aplicar el descuento.
 */
export function calculateDiscount(
  price: number,
  discount: number
): number {
  return price - price * (discount / 100);
}
```

Ejemplo de hook:

```tsx
/**
 * Gestiona el estado de apertura y cierre de un elemento interactivo.
 *
 * @returns Estado actual y funciones para modificarlo.
 */
export function useToggle() {
  // Implementación
}
```

Los componentes Astro también deben incluir un bloque de documentación TSDoc que describa su responsabilidad, propiedades relevantes y comportamiento.

No utilizar comentarios redundantes que simplemente repitan lo que el código ya expresa. Documentar especialmente las decisiones, responsabilidades y comportamientos que no sean evidentes.

## 9. Accesibilidad y experiencia de usuario

- Utilizar HTML semántico.
- Incorporar etiquetas accesibles y atributos ARIA cuando sean necesarios.
- Garantizar navegación mediante teclado.
- Mantener contraste suficiente.
- Diseñar interfaces responsive.
- Evitar interacciones que dependan exclusivamente del color.
- Proporcionar estados visuales para hover, focus, active, loading y disabled cuando correspondan.
- Todos los elementos clicables deben tener un cursor pointer (`cursor: pointer`).

## 10. Rendimiento

- Priorizar el renderizado estático de Astro.
- Hidratar únicamente los componentes interactivos necesarios.
- Optimizar imágenes y recursos.
- Evitar dependencias innecesarias.
- Evitar JavaScript en el cliente cuando no aporte valor.
- Evitar cálculos o renderizados redundantes.
- Mantener el CSS optimizado.

## 11. Organización y nomenclatura

- Utilizar nombres descriptivos y consistentes.
- Mantener los nombres de archivos, variables, funciones y componentes en inglés.
- Utilizar PascalCase para componentes y camelCase para funciones y variables.
- Mantener una estructura de carpetas coherente.
- Evitar archivos que acumulen responsabilidades diferentes.
- Agrupar los archivos relacionados con un mismo componente.

## 12. Flujo de trabajo con Claude Code

Antes de implementar cualquier funcionalidad:

1. Analizar la estructura existente.
2. Identificar los componentes y módulos que pueden reutilizarse.
3. Comprender las convenciones actuales.
4. Proponer una solución pequeña y coherente con la arquitectura.
5. Consultar antes de modificar decisiones arquitectónicas importantes.

Durante la implementación:

- Trabajar de forma incremental.
- Resolver una funcionalidad o responsabilidad por tarea.
- Evitar modificaciones ajenas al objetivo solicitado.
- No reescribir archivos completos cuando basten cambios puntuales.
- No modificar dependencias, configuraciones o tecnologías sin autorización.
- Mantener la documentación TSDoc actualizada.
- Explicar brevemente las decisiones técnicas relevantes.

Después de implementar:

- Revisar los cambios realizados.
- Verificar que no existan errores de TypeScript.
- Ejecutar las comprobaciones y pruebas disponibles.
- Comprobar que el proyecto compile correctamente.
- Informar qué archivos se modificaron y por qué.

## 13. Restricciones

No debes:

- Introducir dependencias sin autorización.
- Cambiar Astro por React como framework principal.
- Convertir componentes estáticos en islas interactivas sin necesidad.
- Duplicar componentes o lógica existente.
- Crear abstracciones innecesarias.
- Implementar funcionalidades no solicitadas.
- Cambiar la arquitectura por preferencias personales.
- Eliminar código existente sin justificarlo.
- Omitir la documentación TSDoc de componentes, funciones y hooks.

## 14. Principio rector

La calidad del proyecto se mide por su claridad, organización, consistencia y facilidad de mantenimiento.

**Prioridades fundamentales:**

1. Atomicidad sobre componentes monolíticos.
2. Reutilización sobre duplicación.
3. Simplicidad sobre abstracción innecesaria.
4. Astro sobre hidratación innecesaria de React.
5. Tailwind como sistema principal de estilos, con CSS personalizado cuando aporte valor.
6. Documentación TSDoc sobre código sin documentar.
7. Mantenibilidad sobre soluciones rápidas.
8. Rendimiento desde el diseño.

Toda implementación debe respetar estos principios.
