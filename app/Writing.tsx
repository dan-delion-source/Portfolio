import { writing } from './content';

export default function Writing() {
  return (
    <section id="writing" aria-labelledby="writing-title">
      <small>~/writing</small>
      <h2 id="writing-title">Writing</h2>
      {writing.map(({ slug, title, description, url }) => (
        <article key={slug}>
          <h3><a href={url}>{title} ↗</a></h3>
          <p>{description}</p>
        </article>
      ))}
    </section>
  );
}
