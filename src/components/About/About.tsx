import styled from "styled-components";
import { opening } from "../Hero/Hero.copy";
import { Container } from "../Shared/Container/Container";
import SectionHeading from "../Shared/SectionHeading/SectionHeading";

const Section = styled.section`
  padding-block: var(--section-padding);
  border-block: 1px solid var(--section-rule);
  background: #191c18;
`;

const Spread = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  column-gap: clamp(32px, 7vw, 104px);
  align-items: start;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
    row-gap: 22px;
  }
`;

const Bio = styled.div`
  max-width: 62ch;
  border-left: 1px solid #78673e;
  padding-inline-start: clamp(18px, 3vw, 36px);
  font-size: clamp(16px, 1.35vw, 19px);
  line-height: 1.7;
  color: #e2ddd0;

  p + p { margin-top: 16px; }
`;

export default function About() {
  return (
    <Section id="about" aria-labelledby="about-heading">
      <Container>
        <Spread>
          <SectionHeading title="About Grace" id="about-heading" eyebrow="03 / BIOGRAPHY" />
          <Bio>{opening.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</Bio>
        </Spread>
      </Container>
    </Section>
  );
}
