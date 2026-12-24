export function PageIntro({ title, intro }: { title: string; intro: string }) {
  return (
    <header className="stack prose">
      <h1>{title}</h1>
      <p>{intro}</p>
    </header>
  );
}
