import type { CSSProperties } from 'react';
import tools from './stack.json';

function firstColumn(index: number, widths: number[]) {
  let start = 0;
  for (const width of widths) {
    if (index === start) return widths[0] - width + 1;
    start += width;
  }
  return 'auto';
}

export default function TechStack() {
  return <section id="tech-stack">
    <small>~/skills</small>
    <h2>Tech stack</h2>
    <ul className="stack">
      {tools.map(({ name, file, color }, index) => (
        <li key={name} style={{
          '--brand': color,
          '--desktop-start': firstColumn(index, [9, 8, 6, 4, 2]),
          '--mobile-start': firstColumn(index, [5, 5, 5, 4, 4, 3, 2, 1]),
        } as CSSProperties}>
          <img src={'/stack/' + file + '.svg'} alt="" width="34" height="34"/>
          <span>{name}</span>
        </li>
      ))}
    </ul>
  </section>;
}
