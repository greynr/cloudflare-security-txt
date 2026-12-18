// @ts-nocheck

function securityTxtFor(hostname) {
  return `Canonical: https://${hostname}/.well-known/security.txt
Contact: mailto:admin@pixels.de5.net
Expires: 2027-12-31T12:00:00Z
Preferred-Languages: en
`;
}

const ALLOWED_HOSTS = new Set([
  "*.cloudflare-hostname-guard.shawnhillary.workers.dev",
  "cloudflare-hostname-guard.shawnhillary.workers.dev",
  "*.cookie.kz.ci",
  "cookie.kz.ci",
  "*.cookie.l.cd",
  "cookie.l.cd",
  "*.cookie.us.ci",
  "cookie.us.ci",
  "*.ertt.de5.net",
  "ertt.de5.net",
  "*.grey.abrdns.com",
  "grey.abrdns.com",
  "*.grey.co.ink",
  "grey.co.ink",
  "*.grey.ee.cd",
  "grey.ee.cd",
  "*.grey.ipv64.net",
  "grey.ipv64.net",
  "*.grey.kk5.uk",
  "grey.kk5.uk",
  "*.grey.kz.ci",
  "grey.kz.ci",
  "*.grey.loc.cc",
  "grey.loc.cc",
  "*.grey.wwxx.uk",
  "grey.wwxx.uk",
  "*.grey.zh.kg",
  "grey.zh.kg",
  "*.grey.zone.cf",
  "grey.zone.cf",
  "*.greys.kz.ci",
  "greys.kz.ci",
  "*.melonn.xwx.me",
  "melonn.xwx.me",
  "*.pine.nx.kg",
  "pine.nx.kg",
  "*.pixel.kz.ci",
  "pixel.kz.ci",
  "*.pixelx.isroot.in",
  "pixelx.isroot.in",
  "*.pixels.de5.net",
  "pixels.de5.net",
  "*.qr.new.tg",
  "qr.new.tg",
  "*.readne.my",
  "readne.my",
  "*.reaver.de5.net",
  "reaver.de5.net",
  "*.rear.sryze.cc",
  "rear.sryze.cc",
  "*.repr.cc.cd",
  "repr.cc.cd",
  "*.shawn.int.yt",
  "shawn.int.yt",
  "*.shawnhillary.my",
  "shawnhillary.my",
  "*.zxen.dpdns.org",
  "zxen.dpdns.org",
  "*.zxn.qd.je",
  "zxn.qd.je",
  "*.greys.pp.ua",
  "greys.pp.ua",
  "*.shawn.pp.ua",
  "shawn.pp.ua",
  "*.ge.kk5.uk",
  "ge.kk5.uk",
]);

function normalizeHostname(hostname) {
  return hostname.toLowerCase().replace(/\.$/, "");
}

function isAllowedHost(hostname) {
  return [...ALLOWED_HOSTS].some((rule) => {
    if (rule.startsWith("*.")) {
      const suffix = rule.slice(1); // Includes the leading dot.
      return hostname.endsWith(suffix) && hostname.length > suffix.length;
    }
    return hostname === rule;
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const hostname = normalizeHostname(url.hostname);
    const isSecurityTxtPath =
      url.pathname === "/.well-known/security.txt"

    if (isSecurityTxtPath && isAllowedHost(hostname)) {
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
