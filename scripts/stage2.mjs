// Switches the repo to Stage 2. Run with `npm run stage2` after `git pull`.
import { copyFileSync, cpSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const incoming = join(root, "stage2");
const model = join(root, "src", "model", "schema.ts");
const saved = join(root, "src", "model", "schema.candidate.ts");

if (!existsSync(incoming)) {
  console.error("No se encontró la carpeta stage2/. Primero ejecuta: git pull --no-rebase --no-edit");
  process.exit(1);
}

// Keep the Stage 1 model. An existing copy is never overwritten.
if (!existsSync(saved) && existsSync(model)) {
  copyFileSync(model, saved);
}

cpSync(incoming, root, { recursive: true, force: true });

console.log("Listo. Estás en la Etapa 2.");
console.log("- Tu modelo de la Etapa 1 quedó guardado en src/model/schema.candidate.ts.");
console.log("- Las instrucciones están en docs/etapa-2.md.");
console.log("- Puedes ejecutar las pruebas con: npm test");
