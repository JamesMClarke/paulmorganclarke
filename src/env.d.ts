/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly FORCE_THEME?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
