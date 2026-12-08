import styled from "styled-components";
export const Eyebrow = styled.span`
  display: block;
  margin-bottom: clamp(14px, 1.4vw, 18px);
  color: #d3b47b;
  font-family: var(--font-body);
  font-size: 12px;
  font-weight: 600;
  line-height: 1.8;
  letter-spacing: 0.18em;
  text-transform: uppercase;
`;
export const Title = styled.h2`
  font-size: var(--heading-section-size);
  line-height: 1.02;
  letter-spacing: -0.035em;
`;
export const Copy = styled.p`
  max-width: var(--text-width);
  color: var(--text-muted);
  font-size: clamp(16px, 1.4vw, 18px);
  margin-top: 12px;
  line-height: 1.65;
`;
