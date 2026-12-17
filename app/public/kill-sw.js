// Private beta: the web app is closed (see netlify.toml). Browsers that already installed the offline
// service worker would keep opening the cached app, so /sw.js is served as this file: it empties the
// caches, removes itself and sends open tabs to the waitlist. Remove the beta rules in netlify.toml to
// open the web app again.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys()) await caches.delete(k);
      await self.registration.unregister();
      for (const c of await self.clients.matchAll({ type: "window" })) c.navigate("https://carvcam.com/beta/");
    })(),
  );
});
