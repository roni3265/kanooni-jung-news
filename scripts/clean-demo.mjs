// Launch se pehle: saari demo khabrein/videos (jinme `demo: true` likha hai) hata deta hai.
// Chalane ka tareeka:  npm run clean-demo
import fs from "node:fs";
import path from "node:path";

let removed = 0;
for (const dir of ["src/articles", "src/videos"]) {
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith(".md")) continue;
    const p = path.join(dir, f);
    if (/^demo:\s*true\s*$/m.test(fs.readFileSync(p, "utf8"))) {
      fs.unlinkSync(p);
      removed++;
    }
  }
}
console.log(`${removed} demo files hata di gayi.`);
console.log('Ab src/_data/site.json me "demo": false kar dein.');
