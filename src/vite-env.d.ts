/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Public origin for canonical URLs and sitemap entries, e.g. https://example.com */
  readonly VITE_SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
