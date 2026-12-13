import fs from "node:fs";
import path from "node:path";

const dist = path.resolve(process.cwd(), "dist");
const indexPath = path.join(dist, "index.html");
const actividadesPath = path.join(dist, "actividades", "index.html");
const adminPath = path.join(dist, "admin", "index.html");

if (!fs.existsSync(indexPath)) {
  throw new Error("No se encontró dist/index.html. Ejecuta npm run build primero.");
}
if (!fs.existsSync(actividadesPath)) {
  throw new Error("No se encontró dist/actividades/index.html.");
}
if (!fs.existsSync(adminPath)) {
  throw new Error("No se encontró dist/admin/index.html.");
}

const indexHtml = fs.readFileSync(indexPath, "utf8");
const adminHtml = fs.readFileSync(adminPath, "utf8");

// 1. Verificar contenido clave de la fundación
for (const expected of ["Fundación Olas de Cambio", "text-justify", "theme-toggle-btn"]) {
  if (!indexHtml.includes(expected)) {
    throw new Error(`Falta contenido esperado en index.html: ${expected}`);
  }
}

// 2. Verificar que /admin compila correctamente
if (!adminHtml.includes("Publicar Actividades")) {
  throw new Error("dist/admin/index.html no contiene el panel esperado.");
}

// 3. Verificar que todas las imágenes locales referenciadas en index.html existen en dist/
const localImages = [...indexHtml.matchAll(/src="(\/images\/[^"]+)"/g)].map((m) => m[1]);
const missing = localImages.filter((src) => !fs.existsSync(path.join(dist, src)));
if (missing.length > 0) {
  throw new Error(`Imágenes faltantes en dist/: ${missing.join(", ")}`);
}

const justifyCount = (indexHtml.match(/text-justify/g) || []).length;
console.log(
  `✅ Smoke test aprobado: ${localImages.length} imágenes locales verificadas, ${justifyCount} bloques justificados, / y /admin listos.`
);
