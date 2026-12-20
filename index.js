// @ts-nocheck

function securityTxtFor(hostname) {
  return `Canonical: https://${hostname}/.well-known/security.txt
Contact: mailto:admin@pixels.de5.net
Expires: 2027-12-01T00:00:00Z
Preferred-Languages: en
`;
}

// Exact hostnames only: the routes in wrangler.toml match exact hosts,
// so wildcard entries would never be reached.
const ALLOWED_HOSTS = new Set([
  // Active routes
  "cookie.us.ci",
  "pixel.kz.ci",
  "pixels.de5.net",
  "melonn.xwx.me",
  "ertt.de5.net",
  "greys.kz.ci",
  "cookie.kz.ci",
  "grey.kz.ci",
  "shawnhillary.my",
  "repr.cc.cd",
  "readne.my",
  "grey.loc.cc",
  "zxen.dpdns.org",
  "reaver.de5.net",
  "rear.sryze.cc",
  "greys.pp.ua",
  "shawn.pp.ua",
  "grey.ipv64.net",
  "grey.fj.kg",
  // Routes currently commented out in wrangler.toml (zones not on the account yet)
  "grey.co.ink",
  "grey.kk5.uk",
  "ge.kk5.uk",
  "cookie.l.cd",
  "grey.zh.kg",
  "grey.wwxx.uk",
  "grey.abrdns.com",
  "pixelx.isroot.in",
  "shawn.int.yt",
  "zxn.qd.je",
  "grey.ee.cd",
  "grey.zone.cf",
  "pine.nx.kg",
  "qr.new.tg",
  "grey.localhost.cc",
]);

function normalizeHostname(hostname) {
  return hostname.toLowerCase().replace(/\.$/, "");
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const hostname = normalizeHostname(url.hostname);

    if (
      url.pathname === "/.well-known/security.txt" &&
      ALLOWED_HOSTS.has(hostname)
    ) {
      return new Response(securityTxtFor(hostname), {
        headers: {
          "content-type": "text/plain; charset=utf-8",
          "cache-control": "public, max-age=3600",
          "x-content-type-options": "nosniff",
        },
      });
    }

    // Other paths and hostnames go to the configured origin.
    return fetch(request);
  },
};
