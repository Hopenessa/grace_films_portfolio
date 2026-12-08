import styled from "styled-components";
export const Section = styled.section`
  overflow-anchor: none;
  padding-block: var(--section-padding);

  border-bottom: 1px solid var(--section-rule);
`;
export const Layout = styled.div`
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  gap: 45px;
  margin-top: var(--section-gap);
  align-items: start;
  @media (max-width: 800px) {
    grid-template-columns: 1fr;
    gap: 25px;
  }
`;
export const Item = styled.article<{ $active: boolean }>`
  cursor: pointer;
  transition: background 0.2s ease;
  &:hover,
  &:focus-within {
    background: rgba(231, 181, 82, 0.035);
  }
  position: relative;
  padding: 14px 10px 16px 20px;
  border-bottom: 1px solid #383a32;
  &:last-child {
    border-bottom: 0;
  }
  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 15px;
    bottom: 22px;
    width: 3px;
    background: ${(p) => (p.$active ? "var(--color-gold)" : "transparent")};
    border-radius: 2px;
  }
  p {
    max-width: var(--text-width);
    color: var(--text-muted);
    font-size: 15px;
    line-height: 1.55;
    margin-top: 8px;
  }
`;
export const Select = styled.button`
  display: flex;
  justify-content: space-between;
  gap: 15px;
  width: 100%;
  text-align: left;
  padding: 0;
  align-items: center;
  h3 {
    font-size: var(--heading-work-size);
    line-height: 1.08;
    letter-spacing: -0.015em;
  }
  small {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #aaa99f;
    white-space: nowrap;
  }
  @media (max-width: 500px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 7px;
  }
`;
export const Links = styled.div`
  display: flex;
  gap: 4px 18px;
  align-items: center;
  flex-wrap: wrap;
  margin-top: 8px;
  font-size: 14px;

  a, button {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    min-height: 40px;
    padding: 3px 0;
    color: var(--color-gold);
    text-align: left;

    svg { flex: none; }

    &:hover, &:focus-visible {
      text-decoration: underline;
    }
  }

  a { color: #c9c7bc; }
  a:hover, a:focus-visible { color: var(--color-gold); }

  @media (max-width: 650px) {
    gap: 4px 16px;
    a, button { min-height: 44px; }
    button {
      flex: 0 0 100%;
      width: 100%;
      font-weight: 600;
      border-bottom: 1px solid #78673e;
    }
  }
  span {
    font-size: 11px;
    color: #aaa99f;
  }
`;
export const Paper = styled.div`
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: linear-gradient(135deg, #22251f, #1a1d18);
  border: 1px solid #ffffff03;
  border-radius: 4px;
  padding: 14px 16px;

  @media (min-width: 801px) {
    height: clamp(400px, 62svh, 660px);
  }
`;
export const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
  padding-bottom: 12px;
  border-bottom: 1px solid #383a32;
  font-size: 14px;
  > span {
    overflow-wrap: anywhere;
  }
  div {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  small {
    font-size: 11px;
    color: #c4c0b3;
  }
  button {
    border: 1px solid #42463b;
    border-radius: 50%;
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    color: var(--color-gold);
  }

  button:has(> span) {
    display: inline-flex;
    width: auto;
    gap: 6px;
    padding-inline: 9px;
    font-size: 12px;
  }

  @media (max-width: 650px) {
    button { min-width: 44px; min-height: 44px; }
    gap: 6px;
  }
`;

export const Cover = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  min-height: 0;
  object-fit: contain;
  margin: 0 auto;
`;

export const List = styled.div`
  min-width: 0;
`;

export const ListNavigation = styled.nav`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 14px;
  padding-bottom: 12px;
  font-size: 12px;
  flex-shrink: 0;

  button {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border: 1px solid #42463b;
    border-radius: 50%;
    color: var(--color-gold);
  }
`;

export const PageSurface = styled.div<{ $expanded: boolean }>`
  margin-top: 12px;
  min-height: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
  scrollbar-width: thin;
  scrollbar-color: ${(p) => p.$expanded ? "var(--color-gold) #111310" : "#675e4c transparent"};

  > img {
    flex: 1;
    min-height: 0;
  }

  > div {
    flex: 1;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;

    canvas {
      width: ${(p) => (p.$expanded ? "100%" : "auto")};
      height: ${(p) => (p.$expanded ? "auto" : "100%")};
      max-width: 100%;
      object-fit: contain;
    }
  }

  ${(p) =>
    p.$expanded &&
    `
    display: block;

    > div {
      display: block;
      min-height: auto;
    }

    > div canvas {
      width: 100%;
      height: 100%;
      max-width: none;
    }
  `}

  @media (max-width: 800px) {
    > img {
      height: auto;
      max-height: 420px;
    }
    ${(p) =>
      !p.$expanded &&
      `
      > div canvas {
        width: 100%;
        height: auto;
      }
    `}
  }
`;

export const ReaderDialog = styled.dialog`
  width: min(760px, calc(100vw - 32px));
  height: calc(100svh - 32px);
  max-width: none;
  max-height: none;
  margin: auto;
  padding: 16px;
  border: 1px solid #45483e;
  border-radius: 6px;
  background: #1a1d18;
  color: #f4edde;
  box-shadow: 0 16px 70px #0008;

  &[open] {
    display: flex;
    flex-direction: column;
  }

  @media (max-width: 650px) {
    width: 100%;
    height: 100%;
    height: 100dvh;
    border: 0;
    border-radius: 0;
    padding: max(8px, env(safe-area-inset-top)) 8px max(8px, env(safe-area-inset-bottom));
  }

  &::backdrop {
    background: #080a08d9;
    backdrop-filter: blur(5px);
  }
`;

export const PageSheet = styled.div<{ $width: number; $warm: boolean }>`
  width: ${(p) => p.$width}px;
  aspect-ratio: 1 / 1.41421356237;
  margin: 0 auto;
  flex: none;
  background: ${(p) => (p.$warm ? "#e6d8b8" : "#fff")};

  > div {
    width: 100%;
    height: 100%;
  }

  > img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;

export const ZoomControls = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
  gap: 12px;
  padding-top: 10px;
  font-size: 12px;
  font-variant-numeric: tabular-nums;

  button {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
    min-width: 32px;
    min-height: 32px;
    color: var(--color-gold);
    border: 1px solid #42463b;
    border-radius: 6px;
    padding: 4px 8px;
    &[aria-pressed="true"] { border-color: var(--color-gold); }
  }
  @media (max-width: 650px) {
    gap: 6px;
    button { min-height: 40px; }
  }
`;

export const PageColors = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;

  button {
    color: #d0cec3;

    &[aria-pressed="true"] {
      border-color: var(--color-gold);
      color: var(--color-gold);
    }
  }

  span {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #fff;

    &[data-tone="warm"] {
      background: #e6d8b8;
    }
  }
`;
