import { afterEach, describe, expect, it } from 'vitest';

import { getPdfWorkerUrl } from '@/lib/pdf';

const assetUrl = '/assets/pdf.worker.min-abc123.mjs';

describe('getPdfWorkerUrl', () => {
  afterEach(() => {
    document.head.innerHTML = '';
  });

  it('keeps the worker at the site root without a root path', () => {
    expect(getPdfWorkerUrl('', assetUrl)).toBe(assetUrl);
  });

  it('prefixes the worker with the router basename', () => {
    expect(getPdfWorkerUrl('/spec_bot', assetUrl)).toBe(
      `/spec_bot${assetUrl}`
    );
  });

  it('normalizes a trailing slash and the root path', () => {
    expect(getPdfWorkerUrl('/spec_bot/', assetUrl)).toBe(
      `/spec_bot${assetUrl}`
    );
    expect(getPdfWorkerUrl('/', assetUrl)).toBe(assetUrl);
  });

  it('reads the basename from the og:root_path meta tag by default', () => {
    document.head.innerHTML =
      '<meta property="og:root_path" content="/spec_bot">';

    expect(getPdfWorkerUrl(undefined, assetUrl)).toBe(
      `/spec_bot${assetUrl}`
    );
  });
});
