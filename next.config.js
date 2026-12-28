/** @type {import('next').NextConfig} */
module.exports = {
  // Bildoptimierer aus: 2026 Quelle mehrerer kritischer Lücken. Die App nutzt ihn nicht.
  images: { unoptimized: true },
  // Turbopack-Dateicache aus: Er schrieb Umgebungswerte im Klartext nach .next/ und
  // wiederholte beim Bauen einen einmal gecachten Fehler.
  experimental: { turbopackFileSystemCacheForDev: false, turbopackFileSystemCacheForBuild: false },
};
