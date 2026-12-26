/**
 * Canal de contacto que se muestra en la sección «Contacto».
 */
export interface ContactChannel {
  /** Nombre visible del canal. */
  label: string;
  /** Icono de Astro Icon, con el formato `colección:nombre`. */
  icon: string;
  /** Usuario, número o correo visible. */
  handle?: string;
  /** Enlace al perfil o chat, o `mailto:` para un correo. Sin él, el canal aparece como «Próximamente». */
  href?: string;
}

/**
 * Canales de contacto, en orden de aparición.
 *
 * Para activar uno basta con añadir `handle` y `href`. El enlace de WhatsApp es
 * `https://wa.me/` seguido del número con prefijo de país, sin `+` ni espacios.
 */
export const contactChannels: ContactChannel[] = [
  {
    label: 'WhatsApp',
    icon: 'simple-icons:whatsapp',
    handle: '+57 301 840 2050',
    href: 'https://wa.me/573018402050',
  },
  {
    label: 'Gmail',
    icon: 'simple-icons:gmail',
    handle: 'sebas.astrodev@gmail.com',
    href: 'mailto:sebas.astrodev@gmail.com',
  },
  {
    label: 'GitHub',
    icon: 'simple-icons:github',
    handle: 'SebasDev807',
    href: 'https://github.com/SebasDev807',
  },
  {
    label: 'LinkedIn',
    icon: 'simple-icons:linkedin',
    handle: 'Juan Sebastián Astudillo',
    href: 'https://www.linkedin.com/in/juan-sebasti%C3%A1n-astudillo-ordonez-3924262b9/',
  },
];

/**
 * Calcula los atributos del enlace de un canal.
 *
 * @param href - Destino del canal, si lo tiene.
 * @returns `href` y, solo en los enlaces web, los atributos para abrirlos en otra
 * pestaña; los `mailto:` abren la aplicación de correo.
 */
export function getLinkAttributes(href?: string): {
  href?: string;
  target?: '_blank';
  rel?: 'noopener';
} {
  return href?.startsWith('https:') ? { href, target: '_blank', rel: 'noopener' } : { href };
}
