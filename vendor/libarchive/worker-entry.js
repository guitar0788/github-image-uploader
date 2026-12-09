// Decode the vendored WASM locally so GitHub's file API can store it as a small asset.
const originalFetch = globalThis.fetch.bind(globalThis);
globalThis.fetch = async (input, options) => {
  if (String(input).endsWith('/libarchive.wasm')) {
    const response = await originalFetch(new URL('./libarchive.wasm.gz', import.meta.url), options);
    if (!response.ok) return response;
    return new Response(response.body.pipeThrough(new DecompressionStream('gzip')), {
      status: response.status,
      headers: {'Content-Type': 'application/wasm'}
    });
  }
  return originalFetch(input, options);
};
await import('./worker-bundle.js');
