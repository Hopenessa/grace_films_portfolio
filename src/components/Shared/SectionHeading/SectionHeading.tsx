import { Title, Copy, Eyebrow } from "./SectionHeading.styles";
export default function SectionHeading({
  title,
  description,
  eyebrow,
  id,
}: {
  title: string;
  description?: string;
  eyebrow?: string;
  id?: string;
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
