const glyphs = '   .:+=*';
const field = Array.from({ length: 72 }, (_, row) =>
  Array.from({ length: 220 }, (_, column) => {
    const wave = row / 8 + Math.sin(column / 25) * 1.8 + Math.cos(column / 19 + row / 15);
    const ridge = (1 + Math.cos(wave * 3)) / 2;
    return glyphs[Math.floor(ridge ** 3 * (glyphs.length - 1))];
  }).join('')
).join('\n');

export default function AsciiBackdrop() {
  return <div className="ascii-backdrop" aria-hidden="true"><pre>{field}</pre></div>;
}
