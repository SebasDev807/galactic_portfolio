/**
 * Enlace de la navegación principal.
 */
export interface NavItem {
  /** Texto visible del enlace. */
  label: string;
  /** Ruta o URL de destino. */
  href: string;
}

/**
 * Enlaces de la navegación principal, en orden de aparición.
 *
 * Las secciones usan rutas absolutas con ancla (`/#id`) para que funcionen
 * también desde páginas distintas a la de inicio.
 */
export const navigation: NavItem[] = [
  { label: 'Inicio', href: '/#inicio' },
  { label: 'Sobre mí', href: '/#sobre-mi' },
  { label: 'Habilidades', href: '/#habilidades' },
  { label: 'Proyectos', href: '/#proyectos' },
];

/**
 * Llamada a la acción de contacto que la barra de navegación muestra
 * como botón destacado, separada de los enlaces de sección.
 */
export const contactCta: NavItem = { label: 'Trabajemos juntos', href: '/#contacto' };
