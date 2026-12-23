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
  // Active routes (A-Z)
  "cookie.kz.ci",
  "cookie.us.ci",
  "ertt.de5.net",
  "grey.fj.kg",
  "grey.ipv64.net",
  "grey.kz.ci",
  "grey.loc.cc",
  "greys.kz.ci",
  "greys.pp.ua",
  "melonn.xwx.me",
  "pixel.kz.ci",
  "pixels.de5.net",
  "readne.my",
  "rear.sryze.cc",
  "reaver.de5.net",
  "repr.cc.cd",
  "shawn.name.my",
  "shawn.pp.ua",
  "shawnhillary.my",
  "xyz.kk0.uk",
  "zxen.dpdns.org",
  // Routes commented out in wrangler.toml (zones not on the account yet, A-Z)
  "cookie.l.cd",
  "ge.kk5.uk",
  "grey.abrdns.com",
  "grey.co.ink",
  "grey.ee.cd",
  "grey.kk5.uk",
  "grey.localhost.cc",
  "grey.wwxx.uk",
  "grey.zh.kg",
  "grey.zone.cf",
  "pine.nx.kg",
  "pixelx.isroot.in",
  "qr.new.tg",
  "shawn.int.yt",
  "zxn.qd.je",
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
      // RFC 9116 requires HTTPS for web access.
      if (url.protocol === "http:") {
        url.protocol = "https:";
        return Response.redirect(url.toString(), 301);
      }

      if (request.method !== "GET" && request.method !== "HEAD") {
        return new Response(null, {
          status: 405,
          headers: { allow: "GET, HEAD" },
        });
      }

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
