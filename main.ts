// Ramalan dompet minggu depan, ditulis sekali lalu disimpan sebagai entri.
import { mkdir, writeFile } from "node:fs/promises";
const ramalanDompet =
  "Mercury enters your wallet: expect sudden gains, instant regret, and one coin you swore you'd never buy again. Again.";
const langitLangit = 140;
const panjangRamalan = Array.from(ramalanDompet).length;
const kosongMelulu = ramalanDompet.trim() === "";
if (kosongMelulu) {
  throw new Error("ramalan dompet kosong, tidak ada yang bisa disimpan");
}
if (panjangRamalan > langitLangit) {
  throw new Error(
    `ramalan dompet sepanjang ${panjangRamalan}, sudah lewat langit-langit ${langitLangit}`,
  );
}
if (ramalanDompet.split("\n").length !== 1) {
  throw new Error("ramalan dompet wajib muat dalam satu baris saja");
}
// Aturannya paling banyak 20 kata, jadi kata-katanya ikut dihitung.
const hitungKata = ramalanDompet.trim().split(/\s+/).filter(Boolean).length;
if (hitungKata > 20) {
  throw new Error(`ramalan dompet berisi ${hitungKata} kata, melebihi 20`);
}
await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", ramalanDompet, "utf8");
console.log(`ramalan tersimpan, ${panjangRamalan} karakter`);
