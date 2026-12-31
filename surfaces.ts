import * as T from "three";

// Repeatable linear albedo / relief maps shared by every region.
function surfaceMap(
  size: number,
  sample: (x: number, y: number, random: () => number) => number,
) {
  const data = new Uint8Array(size * size * 4);
  let seed = 8731;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const offset = (x + y * size) * 4;
      const value = Math.min(255, Math.max(0, sample(x, y, random)));
      data[offset] = data[offset + 1] = data[offset + 2] = value;
      data[offset + 3] = 255;
    }
  const map = new T.DataTexture(data, size, size);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.generateMipmaps = true;
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipMapLinearFilter;
  map.anisotropy = 4;
  map.needsUpdate = true;
  return map;
}
export const masonry = surfaceMap(128, (_x, _y, r) => 184 + 71 * r());
export const shingles = surfaceMap(128, (x, y, r) => {
  const row = Math.floor(x / 16);
  const seam = x % 16 < 2 || (y + row * 8) % 16 === 0;
  return seam ? 103 : 173 + 43 * r() + 2 * (x % 16);
});
export const ripples = surfaceMap(256, (x, y, r) => {
  const a = (x * Math.PI) / 128,
    b = (y * Math.PI) / 128;
  return (
    201 +
    12 *
      Math.sin(
        32 * b + 6 * Math.sin(7 * a + 3 * b) + 2 * Math.cos(13 * a - 17 * b),
      ) +
    11 * Math.cos(23 * b - 16 * a + 4 * Math.sin(8 * a + b)) +
    9 * Math.sin(15 * b + 11 * a) +
    18 * r()
  );
});
ripples.repeat.set(3, 5);
