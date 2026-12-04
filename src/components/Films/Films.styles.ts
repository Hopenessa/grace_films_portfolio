import styled, { keyframes } from "styled-components";
export const Section = styled.section`
  padding-block: var(--section-padding) clamp(30px, 4vw, 48px);
  overflow-anchor: none;
  border-bottom: 1px solid var(--section-rule);
`;
export const Heading = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: var(--section-gap);
`;
export const Track = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 2fr) repeat(2, minmax(0, 1fr));
  gap: clamp(14px, 2.1vw, 28px);
  align-items: start;

  @media (max-width: 650px) {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 20px;
  }
`;
const revealFilm = keyframes`
  from {
    opacity: 0;
    transform: translateY(5px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const Card = styled.article<{ $active: boolean }>`
  min-width: 0;
  @media (min-width: 651px) {
    padding-top: ${(p) => (p.$active ? "0" : "clamp(16px, 3.2vw, 42px)")};
  }
  @media (prefers-reduced-motion: no-preference) {
    > :nth-child(2),
    > button > :not(:first-child) {
      animation: ${revealFilm} 280ms cubic-bezier(0.22, 1, 0.36, 1) both;
    }
  }

  h3 {
    font-size: ${(p) => (p.$active ? "var(--heading-work-size)" : "clamp(20px, 1.7vw, 24px)")};
    letter-spacing: -0.015em;
    line-height: 1.08;
  }
  p {
    font-size: 16px;
    line-height: 1.65;
    max-width: var(--text-width);
    color: var(--text-muted);
    margin-top: 10px;
  }
  @media (max-width: 650px) {
    display: ${(p) => (p.$active ? "block" : "none")};
  }
`;
export const Preview = styled.div`
  display: block;
  position: relative;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  background: #252820;
  transform-origin: top left;
  &[data-selected-film] {
    z-index: 1;
  }
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    @media (prefers-reduced-motion: no-preference) {
      transition: transform 360ms ease;
    }
  }
  @media (hover: hover) and (prefers-reduced-motion: no-preference) {
    &:hover img {
      transform: scale(1.015);
    }
  }
`;
export const Meta = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 10px;
  align-items: baseline;
  margin-top: 12px;
`;
export const FilmCopy = styled.div`
  margin-top: 14px;

  > span {
    color: #aaa99f;
    font-size: 12px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }

  > div {
    margin-top: 4px;
  }
`;

export const FilmCounter = styled.span`
  color: #b7b7ae;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`;

export const FilmIndex = styled.div`
  display: none;

  @media (max-width: 650px) {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
  }
`;
export const IndexItem = styled.button`
  min-width: 0;
  min-height: 44px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 0;
  border-top: 1px solid var(--section-rule);
  color: var(--text-muted);
  font-size: 13px;
  line-height: 1.15;
  text-align: left;
  img { display: none; }

  small {
    flex: none;
    color: #a4a59a;
    font-variant-numeric: tabular-nums;
  }

  &[aria-pressed="true"], &:hover, &:focus-visible {
    border-color: var(--color-gold);
    color: var(--color-gold);
  }
  &[aria-pressed="true"] small { color: inherit; }

  @media (max-width: 650px) {
    flex-direction: column;
    align-items: stretch;
    justify-content: flex-start;
    gap: 6px;
    padding: 5px 0 0;
    font-size: clamp(11px, 3.2vw, 13px);

    small { display: none; }
    img {
      display: block;
      width: 100%;
      height: auto;
      aspect-ratio: 16 / 9;
      object-fit: cover;
    }
  }
`;
export const Arrows = styled.div`
  display: flex;
  align-items: center;
  gap: clamp(6px, 2vw, 14px);
  justify-content: flex-end;
  @media (max-width: 650px) { display: none; }
  button {
    border: 1px solid #383a32;
    border-radius: 50%;
    width: 44px;
    height: 44px;
    display: grid;
    place-items: center;
    background: #ffffff04;
    &:hover {
      border-color: var(--color-gold);
      color: var(--color-gold);
    }
  }
`;

export const SelectCard = styled.button`
  display: block;
  width: 100%;
  border: 0;
  padding: 0;
  text-align: left;
  background: transparent;

  &:hover,
  &:focus-visible {
    color: var(--color-gold);

    & > ${Preview} {
      box-shadow: 0 0 0 1px var(--color-gold);
    }
  }
`;
export const Details = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
  color: #a2a598;
  font-size: 15px;

  ${SelectCard}:hover &,
  ${SelectCard}:focus-visible & {
    color: var(--color-gold);
  }
`;
export const WatchBadge = styled.span`
  position: absolute;
  left: 12px;
  bottom: 12px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border: 1px solid var(--color-gold);
  border-radius: 999px;
  background: #111e;
  color: var(--color-gold);
  font-size: 13px;
  font-weight: 600;
  transition:
    background 0.2s ease,
    color 0.2s ease;

  ${Preview}:hover &,
  ${Preview}:focus-visible & {
    background: var(--color-gold);
    color: #111;
  }
`;
