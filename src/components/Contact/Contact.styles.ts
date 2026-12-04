import styled from "styled-components";

export const Section = styled.section`
  padding-block: var(--section-padding);
  border-bottom: 1px solid var(--section-rule);
  background: linear-gradient(115deg, #ffffff03, transparent 70%);
`;

export const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  align-items: center;
  margin-top: var(--section-gap);
  gap: clamp(28px, 5vw, 72px);

  @media (max-width: 850px) {
    grid-template-columns: 1fr;
    gap: 28px;
  }
`;

export const Copy = styled.div`
  max-width: var(--text-width);

  h3 {
    font-size: var(--heading-work-size);
    line-height: 1.08;
    letter-spacing: -0.015em;
    margin-bottom: 12px;
  }

  p {
    font-size: 16px;
    line-height: 1.75;
    color: var(--text-muted);
  }

`;

export const Links = styled.nav`
  min-width: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 24px;
  border-left: 1px solid #ffffff26;
  padding-left: clamp(24px, 3vw, 44px);

  @media (max-width: 850px) {
    border-left: 0;
    padding-left: 0;
    gap: 20px;
  }

  a {
    display: flex;
    align-items: center;
    gap: 18px;
    min-height: 68px;
    padding: 8px 4px;
    color: #f4edde;
    transition: color 0.2s;

    > svg {
      flex-shrink: 0;
      color: var(--color-gold);
    }

    > span {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-width: 0;
    }

    small {
      color: var(--text-muted);
      font-size: 13px;
    }

    span > span {
      font-size: clamp(16px, 1.4vw, 20px);
      line-height: 1.5;
      overflow-wrap: anywhere;
    }

    &:hover,
    &:focus-visible {
      color: var(--color-gold);
    }
  }
`;
