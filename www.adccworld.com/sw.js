if (!self.define) {
    let e, s = {};
    const i = (i, c) => (i = new URL(i + ".js", c).href, s[i] || new Promise(s => {
        if ("document" in self) {
            const e = document.createElement("script");
            e.src = i, e.onload = s, document.head.appendChild(e)
        } else e = i, importScripts(i), s()
    }).then(() => {
        let e = s[i];
        if (!e) throw new Error(`Module ${i} didn’t register its module`);
        return e
    }));
    self.define = (c, n) => {
        const t = e || ("document" in self ? document.currentScript.src : "") || location.href;
        if (s[t]) return;
        let a = {};
        const r = e => i(e, t),
            o = {
                module: {
                    uri: t
                },
                exports: a,
                require: r
            };
        s[t] = Promise.all(c.map(e => o[e] || r(e))).then(e => (n(...e), a))
    }
}
define(["./workbox-93867f5d"], function(e) {
    "use strict";
    importScripts(), self.skipWaiting(), e.clientsClaim(), e.precacheAndRoute([{
        url: "/next/static/_EOldpeX0fMMNlG_dfX2E/_buildManifest.js",
        revision: "a6cc5b0ca498046e29dc3a3ef16877bd"
    }, {
        url: "/next/static/_EOldpeX0fMMNlG_dfX2E/_ssgManifest.js",
        revision: "b6652df95db52feb4daf4eca35380933"
    }, {
        url: "/next/static/chunks/framework-ecc4130bc7a58a64.js",
        revision: "ecc4130bc7a58a64"
    }, {
        url: "/next/static/chunks/main-b002bf463eff310a.js",
        revision: "b002bf463eff310a"
    }, {
        url: "/next/static/chunks/pages/_app-50542259333b0e11.js",
        revision: "50542259333b0e11"
    }, {
        url: "/next/static/chunks/pages/_error-77823ddac6993d35.js",
        revision: "77823ddac6993d35"
    }, {
        url: "/next/static/chunks/pages/admin-0f9c32ccfae3e2f0.js",
        revision: "0f9c32ccfae3e2f0"
    }, {
        url: "/next/static/chunks/pages/films-b628c6f792b84b96.js",
        revision: "b628c6f792b84b96"
    }, {
        url: "/next/static/chunks/pages/home-1211a197cae3e262.js",
        revision: "1211a197cae3e262"
    }, {
        url: "/next/static/chunks/pages/index-ddf670e334fd031f.js",
        revision: "ddf670e334fd031f"
    }, {
        url: "/next/static/chunks/pages/submit-film-39e1bae1b76c808d.js",
        revision: "39e1bae1b76c808d"
    }, {
        url: "/next/static/chunks/polyfills-78c92fac7aa8fdd8.js",
        revision: "79330112775102f91e1010318bae2bd3"
    }, {
        url: "/next/static/chunks/webpack-8fa1640cc84ba8fe.js",
        revision: "8fa1640cc84ba8fe"
    }, {
        url: "/next/static/css/062801f150fc6136.css",
        revision: "062801f150fc6136"
    }, {
        url: "/adccworld-logo.png",
        revision: "23cee3a86ee2321b271872a6d4f2d76c"
    }, {
        url: "/icon-192x192.png",
        revision: "cb9083b67cf6114826a8995f0644b835"
    }, {
        url: "/icon-512x512.png",
        revision: "11d6b36cad6d2256c144e73015930e2c"
    }, {
        url: "/manifest.json",
        revision: "bf8c82c7cefd68e1098e323e12e66801"
    }, {
        url: "/og-image.png",
        revision: "f8998cf1f5cdd217c5fdb0160bb5e612"
    }, {
        url: "/robots.txt",
        revision: "34a922794c93861eb38724ab2972157b"
    }, {
        url: "/sitemap.xml",
        revision: "1730b9d76d3f44e4dd362e2b6dc34290"
    }], {
        ignoreURLParametersMatching: []
    }), e.cleanupOutdatedCaches(), e.registerRoute("/", new e.NetworkFirst({
        cacheName: "start-url",
        plugins: [{
            cacheWillUpdate: async ({
                request: e,
                response: s,
                event: i,
                state: c
            }) => s && "opaqueredirect" === s.type ? new Response(s.body, {
                status: 200,
                statusText: "OK",
                headers: s.headers
            }) : s
        }]
    }), "GET"), e.registerRoute(/\/(stream|sync|admin)\/.*/i, new e.NetworkOnly, "GET"), e.registerRoute(/railway\.app\/.*/i, new e.NetworkOnly, "GET"), e.registerRoute(/storage\.googleapis\.com\/.*/i, new e.NetworkOnly, "GET"), e.registerRoute(/\/next\/static\/.*/i, new e.CacheFirst({
        cacheName: "next-static",
        plugins: [new e.ExpirationPlugin({
            maxEntries: 200,
            maxAgeSeconds: 2592e3
        })]
    }), "GET"), e.registerRoute(/\.(woff2?|ttf|otf|eot)(\?.*)?$/i, new e.CacheFirst({
        cacheName: "fonts",
        plugins: [new e.ExpirationPlugin({
            maxEntries: 20,
            maxAgeSeconds: 31536e3
        })]
    }), "GET"), e.registerRoute(/\.(png|jpg|jpeg|webp|svg|ico)(\?.*)?$/i, new e.CacheFirst({
        cacheName: "images",
        plugins: [new e.ExpirationPlugin({
            maxEntries: 50,
            maxAgeSeconds: 604800
        })]
    }), "GET")
});