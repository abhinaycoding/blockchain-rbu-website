import React from 'react';

function createNoiseTile() {
  if (typeof document === 'undefined') return '';
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  const img = ctx.createImageData(128, 128);
  const data = img.data;
  let seed = 0x1337beef;
  for (let i = 0; i < data.length; i += 4) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const v = (seed >>> 24) & 0xff;
    data[i] = v;
    data[i + 1] = v;
    data[i + 2] = v;
    data[i + 3] = 14;
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

const NOISE_TILE_URL = createNoiseTile();

const NoiseOverlay = () => {
  if (!NOISE_TILE_URL) return null;

  return (
    <div
      className="fixed inset-0 w-full h-full pointer-events-none z-[9999] hidden md:block"
      style={{
        backgroundImage: `url(${NOISE_TILE_URL})`,
        backgroundRepeat: 'repeat',
      }}
    />
  );
};

export default NoiseOverlay;
