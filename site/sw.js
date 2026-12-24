/**
 * Keeps the game in the browser after the first visit. The next start is much faster, and playing
 * alone works without internet. `scripts/build.mjs` fills in the list of files and a fingerprint
 * of them. When any file of the game changes, so does the fingerprint, and the old copy is thrown away.
 */
const CACHE = 'ghera-ccaba31627c4';
const FILES = ["./assets/icon-180.png","./assets/icon-192.png","./assets/icon-512.png","./assets/icon.svg","./assets/nature/bark_oak.webp","./assets/nature/bark_pine.webp","./assets/nature/billboards.webp","./assets/nature/leaves_ash.webp","./assets/nature/leaves_oak.webp","./assets/nature/leaves_pine.webp","./assets/nature/nature.glb","./assets/nature/rock.webp","./assets/soldiers/motions.glb","./assets/soldiers/nomad.glb","./assets/soldiers/nomad_color.webp","./assets/soldiers/nomad_normal.webp","./assets/soldiers/raider.glb","./assets/soldiers/raider_color.webp","./assets/soldiers/raider_normal.webp","./assets/soldiers/ranger.glb","./assets/soldiers/ranger_color.webp","./assets/soldiers/ranger_normal.webp","./assets/soldiers/scout.glb","./assets/soldiers/scout_color.webp","./assets/soldiers/scout_normal.webp","./assets/sounds/ambience.mp3","./assets/sounds/bandage.mp3","./assets/sounds/bell.mp3","./assets/sounds/betrayal.mp3","./assets/sounds/blast.mp3","./assets/sounds/body_1.mp3","./assets/sounds/body_2.mp3","./assets/sounds/body_3.mp3","./assets/sounds/bolt.mp3","./assets/sounds/bolt_long.mp3","./assets/sounds/button.mp3","./assets/sounds/casing_1.mp3","./assets/sounds/casing_2.mp3","./assets/sounds/dhol.mp3","./assets/sounds/dhol_low.mp3","./assets/sounds/dhol_win.mp3","./assets/sounds/draw_weapon.mp3","./assets/sounds/engine.mp3","./assets/sounds/falcon.mp3","./assets/sounds/fall.mp3","./assets/sounds/gulal.mp3","./assets/sounds/heartbeat.mp3","./assets/sounds/hit.mp3","./assets/sounds/hit_kill.mp3","./assets/sounds/horn.mp3","./assets/sounds/hurt_1.mp3","./assets/sounds/hurt_2.mp3","./assets/sounds/hurt_3.mp3","./assets/sounds/impact_1.mp3","./assets/sounds/impact_2.mp3","./assets/sounds/impact_3.mp3","./assets/sounds/kite_cut.mp3","./assets/sounds/kite_open.mp3","./assets/sounds/magazine_in.mp3","./assets/sounds/magazine_out.mp3","./assets/sounds/mark.mp3","./assets/sounds/marksman_1.mp3","./assets/sounds/marksman_2.mp3","./assets/sounds/patakha.mp3","./assets/sounds/peace.mp3","./assets/sounds/pistol_1.mp3","./assets/sounds/pistol_2.mp3","./assets/sounds/pump.mp3","./assets/sounds/rifle_1.mp3","./assets/sounds/rifle_2.mp3","./assets/sounds/rifle_3.mp3","./assets/sounds/sea.mp3","./assets/sounds/shell_1.mp3","./assets/sounds/shell_2.mp3","./assets/sounds/shell_3.mp3","./assets/sounds/shotgun_1.mp3","./assets/sounds/shotgun_2.mp3","./assets/sounds/smg_1.mp3","./assets/sounds/smg_2.mp3","./assets/sounds/smg_3.mp3","./assets/sounds/sniper_1.mp3","./assets/sounds/sniper_2.mp3","./assets/sounds/step_dirt_1.mp3","./assets/sounds/step_dirt_2.mp3","./assets/sounds/step_dirt_3.mp3","./assets/sounds/step_dirt_4.mp3","./assets/sounds/step_grass_1.mp3","./assets/sounds/step_grass_2.mp3","./assets/sounds/step_grass_3.mp3","./assets/sounds/step_grass_4.mp3","./assets/sounds/step_road_1.mp3","./assets/sounds/step_road_2.mp3","./assets/sounds/step_road_3.mp3","./assets/sounds/step_road_4.mp3","./assets/sounds/step_water_1.mp3","./assets/sounds/step_water_2.mp3","./assets/sounds/step_water_3.mp3","./assets/sounds/step_water_4.mp3","./assets/sounds/step_wood_1.mp3","./assets/sounds/step_wood_2.mp3","./assets/sounds/step_wood_3.mp3","./assets/sounds/step_wood_4.mp3","./assets/sounds/take_item.mp3","./assets/sounds/take_weapon.mp3","./assets/sounds/throw.mp3","./assets/sounds/trigger_empty.mp3","./assets/sounds/whizz_1.mp3","./assets/sounds/whizz_2.mp3","./assets/sounds/whizz_3.mp3","./assets/sounds/wind.mp3","./assets/sounds/zone_alarm.mp3","./assets/sounds/zone_hum.mp3","./assets/textures/asphalt_color.webp","./assets/textures/asphalt_normal.webp","./assets/textures/brick_color.webp","./assets/textures/brick_normal.webp","./assets/textures/concrete_color.webp","./assets/textures/concrete_normal.webp","./assets/textures/dirt_color.webp","./assets/textures/dirt_normal.webp","./assets/textures/grass_color.webp","./assets/textures/grass_normal.webp","./assets/textures/macro.webp","./assets/textures/metal_color.webp","./assets/textures/metal_normal.webp","./assets/textures/planks_color.webp","./assets/textures/planks_normal.webp","./assets/textures/plaster_color.webp","./assets/textures/plaster_normal.webp","./assets/textures/roof_color.webp","./assets/textures/roof_normal.webp","./assets/textures/sky.webp","./assets/textures/water_normal.webp","./game-e04ae177.js","./","./manifest.webmanifest","./styles-3bd07772.css","./vendor/fonts/khand-ghera-700.woff2","./vendor/fonts/khand-latin-500-normal.woff2","./vendor/fonts/khand-latin-700-normal.woff2"];

self.addEventListener('install', (event) => event.waitUntil((async () => {
  await (await caches.open(CACHE)).addAll(FILES);
  await self.skipWaiting();
})()));

self.addEventListener('activate', (event) => event.waitUntil((async () => {
  for (const name of await caches.keys()) if (name.startsWith('ghera-') && name !== CACHE) await caches.delete(name);
  await self.clients.claim();
})()));

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const { origin, pathname } = new URL(request.url);
  if (request.method !== 'GET' || origin !== location.origin || request.headers.has('range')) return;
  if (request.mode !== 'navigate') event.respondWith(fileFirstFromStore(request));
  else if (/\/(index\.html)?$/.test(pathname)) event.respondWith(pageFirstFromNet(request)); // not the pages around the game
});

/** The page itself always comes fresh from the server if there is a connection, so that updates arrive. */
async function pageFirstFromNet(request) {
  const cache = await caches.open(CACHE);
  try {
    // Ask the server even if the browser has a copy: players with different versions cannot meet.
    let response = await fetch(request.url, { cache: 'no-cache' });
    if (response.redirected) response = await fetch(request);
    if (response.ok) cache.put('./', response.clone());
    return response;
  } catch (error) {
    const stored = await cache.match('./');
    if (stored) return stored;
    throw error;
  }
}

async function fileFirstFromStore(request) {
  const cache = await caches.open(CACHE);
  const stored = await cache.match(request, { ignoreSearch: true });
  if (stored) return stored;
  const response = await fetch(request);
  if (response.ok && response.status === 200) cache.put(request, response.clone());
  return response;
}
