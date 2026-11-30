import sharp from "sharp"; import fs from "fs"; import path from "path";
const [dir, out, cs="6", ws="170"] = process.argv.slice(2); const W=+ws;
const files = fs.readdirSync(dir).filter(f=>/\.(jpe?g|png|webp)$/i.test(f)).sort();
const H = Math.round(W*4/3), c=+cs, rows=Math.ceil(files.length/c);
const comps = await Promise.all(files.map(async (f,i)=>{
  const img = await sharp(path.join(dir,f)).resize(W,H,{fit:"cover"}).toBuffer();
  const label = Buffer.from(`<svg width="${W}" height="${H}"><rect width="34" height="22" fill="#000"/><text x="4" y="16" font-size="15" fill="#ff0" font-family="Arial">${f.slice(0,2)}</text></svg>`);
  const tile = await sharp(img).composite([{input:label}]).toBuffer();
  return {input:tile, left:(i%c)*W, top:Math.floor(i/c)*H};
}));
await sharp({create:{width:c*W,height:rows*H,channels:3,background:"#fff"}}).composite(comps).jpeg({quality:70}).toFile(out);
console.log(files.length, out);
