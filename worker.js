// Una sola dirección para Google: www, http y workers.dev van a https://logisticadikar.com.ar.
// Todo lo demás son archivos estáticos (con sus cabeceras de _headers).
const DOMINIO = 'logisticadikar.com.ar';
const OTROS = new Set(['www.' + DOMINIO, 'dikar.lucianojn8.workers.dev']);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (OTROS.has(url.hostname)) return Response.redirect('https://' + DOMINIO + url.pathname + url.search, 301);
    return env.ASSETS.fetch(request);
  },
};
