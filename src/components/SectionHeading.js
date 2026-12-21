export default function SectionHeading({ eyebrow, title, number }) {
  return (
    <div className="section-heading reveal">
      <div><span className="eyebrow">{number} / {eyebrow}</span><h2>{title}</h2></div>
      <span className="heading-line" />
    </div>
  );
}
