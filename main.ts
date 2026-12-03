import fs from 'node:fs';
import path from 'node:path';
const out = process.env.OUTPUT_DIR ? path.join(process.env.OUTPUT_DIR, 'entry.txt') : '/output/entry.txt';
fs.mkdirSync(path.dirname(out), {recursive: true});
fs.writeFileSync(out, "Mercury enters your wallet: expect sudden gains, instant regret, and one coin you swore you'd never buy again. Again.");
