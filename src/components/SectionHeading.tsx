export default function SectionHeading({
  id,
  children,
}: {
  id?: string;
  children: string;
}) {
  return (
    <h2 className="heading" id={id}>
      <span className="mask">
        <span className="mask__in" data-mask>
          {children}
        </span>
      </span>
    </h2>
  );
}
