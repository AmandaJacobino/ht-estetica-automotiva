/** Large section title with an optional introduction beside it */
export function SectionHead({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="head">
      <h2 className="title">{title}</h2>
      {intro && <p className="j intro">{intro}</p>}
    </div>
  );
}
