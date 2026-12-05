import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Satu cerita pendek berbahasa Indonesia, ditulis untuk divisualisasikan
// sebagai animasi AI: satu latar yang konkret (bukit layang-layang di
// belakang kampung), satu tokoh yang jelas menginginkan sesuatu (Kakek
// Darma ingin suratnya sampai kepada istrinya yang sudah tiada), dan
// satu kejutan di akhir yang membalikkan cerita.
const story = [
  "Setiap sore, Kakek Darma menerbangkan layang-layang dari bukit di belakang kampung.",
  "Bukan untuk dijual. Di ekor tiap layang-layang ia mengikat surat-surat orang kampung: untuk ibu yang sudah tiada, untuk anak yang merantau, untuk kekasih yang tak sempat pamit.",
  "\u201cAngin tahu alamatnya,\u201d katanya sambil mengulur benang.",
  "Suatu sore, layang-layang terakhirnya, kertas merah dengan surat dari Darma sendiri untuk istrinya, putus dan jatuh ke sawah.",
  "Darma berlari, lututnya gemetar, dan menemukannya tergeletak di atas batu nisan istrinya.",
  "Di bawahnya, tertindih, ada selembar kertas lain. Tulisan tangan yang ia kenali: \u201cTerima kasih. Aku sudah sampai.\u201d",
  "Darma duduk di rumput, tertawa sambil menangis, dan untuk pertama kalinya dalam dua puluh tahun, ia pulang tanpa menerbangkan apa pun, karena langit akhirnya menjawab.",
].join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
if (story.length < 1 || story.length > 1000) {
  throw new Error(`Story must be 1-1000 characters, got ${story.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), story, "utf8");
console.log(`Wrote ${story.length} characters to ${join(outDir, "entry.txt")}`);
