import { Title, Copy, Eyebrow } from "./SectionHeading.styles";
export default function SectionHeading({
  title,
  description,
  id,
  eyebrow,
}: {
  title: string;
  description?: string;
  id?: string;
  eyebrow?: string;
}) {
  return (
    <div>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Title id={id} tabIndex={-1}>
        {title}
      </Title>
      {description && <Copy>{description}</Copy>}
    </div>
  );
}
