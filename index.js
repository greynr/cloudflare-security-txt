// @ts-nocheck

function securityTxtFor(hostname) {
  return `Canonical: https://${hostname}/.well-known/security.txt
Contact: mailto:security@${hostname}
Expires: 2027-12-01T00:00:00Z
Preferred-Languages: en
`;
}

// Exact hostnames only. Hosts without their own route in wrangler.toml
// are reached through the */* route on pixels.de5.net.
const ALLOWED_HOSTS = new Set([
  // Served hostnames (A-Z)
  "cookie.kz.ci",
  "cookie.l.cd",
  "cookie.us.ci",
  "elysian.us.mw",
  "ertt.de5.net",
  "ge.kk5.uk",
  "grey.abrdns.com",
  "grey.co.ink",
  "grey.ee.cd",
  "grey.fj.kg",
  "grey.fs.kg",
  "grey.ipv64.net",
  "grey.kk5.uk",
  "grey.kz.ci",
  "grey.loc.cc",
  "grey.localhost.cc",
  "grey.rr.kg",
  "grey.wwxx.uk",
  "grey.zh.kg",
  "grey.zone.cf",
  "greys.kz.ci",
  "greys.pp.ua",
  "melonn.xwx.me",
  "pine.nx.kg",
  "pixel.kz.ci",
  "pixels.de5.net",
  "pixelx.isroot.in",
  "qr.new.tg",
  "readne.my",
  "rear.sryze.cc",
  "reaver.de5.net",
  "repr.cc.cd",
  "shawn.int.yt",
  "shawn.name.my",
  "shawn.pp.ua",
  "shawnhillary.my",
  "xyz.kk0.uk",
  "zxen.dpdns.org",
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
