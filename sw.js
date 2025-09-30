const CACHE_NAME = "clock-weather-cache-v1";
const urlsToCache = [
  "/",
  "/index.html",
  "/styles.css",
  "/script.js", // falls du JS auslagerst
  "/thunderstorm.png",
  "/rain.png",
  "/heavyRain.png",
  "/lightSnow.png",
  "/snow.png",
  "/sleet.png",
  "/foggy.png",
  "/clear.png",
  "/cloudy.png",
  "/overcast.png",
  "/main.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache);
    })
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
