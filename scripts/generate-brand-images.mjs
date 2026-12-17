import { deflateSync } from "node:zlib";
import { writeFileSync } from "node:fs";

const BG = [16, 20, 28];
const GOLD = [212, 180, 120];
const MUTED = [203, 213, 225];

const FONT = {
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  C: ["01111", "10000", "10000", "10000", "10000", "10000", "01111"],
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  G: ["01110", "10001", "10000", "10111", "10001", "10001", "01110"],
  H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  I: ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
  K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
  L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  M: ["10001", "11011", "10101", "10001", "10001", "10001", "10001"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
  V: ["10001", "10001", "10001", "10001", "01010", "01010", "00100"],
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
  " ": ["00000", "00000", "00000", "00000", "00000", "00000", "00000"],
};

function crc32(buffer) {
  let crc = ~0;
  for (const byte of buffer) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
    }
  }
  return ~crc >>> 0;
}

function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const name = Buffer.from(type);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([name, data])));
  return Buffer.concat([length, name, data, crc]);
}

function png(width, height, paint) {
  const stride = width * 3 + 1;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y += 1) {
    const row = y * stride;
    raw[row] = 0;
    for (let x = 0; x < width; x += 1) {
      const [r, g, b] = paint(x, y);
      const index = row + 1 + x * 3;
      raw[index] = r;
      raw[index + 1] = g;
      raw[index + 2] = b;
    }
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 8;
  header[9] = 2;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", header),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

function textWidth(text, scale, tracking) {
  return text.length * (5 * scale + tracking) - tracking;
}

function drawText(pixels, text, x, y, scale, color, tracking = scale) {
  let cursor = x;
  for (const char of text) {
    const glyph = FONT[char];
    if (!glyph) continue;
    glyph.forEach((row, rowIndex) => {
      [...row].forEach((bit, colIndex) => {
        if (bit !== "1") return;
        for (let sy = 0; sy < scale; sy += 1) {
          for (let sx = 0; sx < scale; sx += 1) {
            pixels.set(cursor + colIndex * scale + sx, y + rowIndex * scale + sy, color);
          }
        }
      });
    });
    cursor += 5 * scale + tracking;
  }
}

function canvas(width, height, fill) {
  const pixels = {
    set(x, y, color) {
      if (x < 0 || y < 0 || x >= width || y >= height) return;
      data[y][x] = color;
    },
  };
  const data = Array.from({ length: height }, () => Array.from({ length: width }, () => fill));
  return {
    pixels,
    paint: (x, y) => data[y][x],
    fillRect(x, y, w, h, color) {
      for (let yy = y; yy < y + h; yy += 1) {
        for (let xx = x; xx < x + w; xx += 1) pixels.set(xx, yy, color);
      }
    },
  };
}

function write(path, image) {
  writeFileSync(path, png(image.width, image.height, image.paint));
}

const icon = canvas(32, 32, BG);
drawText(icon.pixels, "YK", 2, 8, 2, GOLD, 2);
write("app/icon.png", { width: 32, height: 32, paint: icon.paint });

const apple = canvas(180, 180, BG);
drawText(apple.pixels, "YK", 22, 58, 12, GOLD, 10);
write("app/apple-icon.png", { width: 180, height: 180, paint: apple.paint });

const og = canvas(1200, 630, BG);
og.fillRect(72, 168, 72, 2, GOLD);
const title = "YOGESH KHANAL";
drawText(og.pixels, title, 72, 210, 9, [248, 250, 252], 8);
drawText(og.pixels, "BUSINESS DEVELOPMENT", 72, 320, 4, GOLD, 4);
drawText(og.pixels, "HOSPITALITY  LEADERSHIP", 72, 364, 4, MUTED, 4);
write("app/opengraph-image.png", { width: 1200, height: 630, paint: og.paint });

console.log("text width", textWidth(title, 9, 8));
