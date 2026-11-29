import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

import getRouterBasename from './router';

/**
 * Build the URL of the pdf.js worker.
 *
 * Vite bakes the worker URL as an absolute path (`/assets/...`), but Chainlit
 * can be served under `CHAINLIT_ROOT_PATH`. The backend rewrites the HTML
 * `src`/`href` attributes for that prefix, not URLs constructed at runtime,
 * so the worker URL has to add the router basename itself.
 */
export const getPdfWorkerUrl = (
  rootPath = getRouterBasename(),
  assetUrl = workerUrl
) => {
  const normalizedRootPath =
    rootPath === '/' ? '' : rootPath.replace(/\/+$/, '');
  return `${normalizedRootPath}${assetUrl}`;
};
