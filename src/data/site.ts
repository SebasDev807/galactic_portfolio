/**
 * Metadatos globales del sitio.
 */
export interface SiteConfig {
  /** Título por defecto de las páginas. */
  title: string;
  /** Descripción por defecto para la meta etiqueta `description`. */
  description: string;
  /** Idioma del documento, usado en el atributo `lang` de `<html>`. */
  lang: string;
}

/** Configuración global del sitio. */
export const site: SiteConfig = {
  title: 'Sebas Astudillo | Desarrollador web',
  description:
    'Portafolio de Sebas Astudillo, desarrollador full stack. Aplicaciones web, simuladores aeroespaciales y proyectos donde se cruzan el código y el espacio.',
  lang: 'es',
};
