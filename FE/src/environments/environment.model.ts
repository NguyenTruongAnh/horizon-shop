export interface Environment {
  production: boolean;
  /** Absolute URL without a trailing slash, used by the SSR server and the browser. */
  apiUrl: string;
  /** Public address of the site without a trailing slash: canonical URLs, share images. */
  siteUrl: string;
}
