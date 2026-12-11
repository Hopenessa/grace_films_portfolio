import { useContext, useState, useEffect, useRef, type MouseEvent } from "react";
import { AssetBase } from "../../shared/assetBase";
import { Menu, X } from "lucide-react";
import { Container } from "../Shared/Container/Container";
import { Bar, Row, Logo, Nav, MenuButton } from "./Header.styles";
const navigation = [
  ["Home", "home"],
  ["Films", "films"],
  ["Screenplays", "screenplays"],
  ["About", "about"],
  ["Contact", "contact"],
];
export default function Header() {
  const base = useContext(AssetBase);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() =>
      document.querySelector<HTMLAnchorElement>("#main-navigation a")?.focus(),
    );
    return () => cancelAnimationFrame(frame);
  }, [open]);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      const headerBottom = document.querySelector("header")?.getBoundingClientRect().bottom ?? 66;
      const readingLine = headerBottom + (window.innerHeight - headerBottom) * 0.38;
      let current = "home";
      if (window.scrollY > 3) {
        for (const [, id] of navigation) {
          const bounds = document.getElementById(id)?.getBoundingClientRect();
          if (bounds && bounds.top <= readingLine) current = id;
        }
      }
      if (
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 3
      )
        current = "contact";
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  const navigate = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    )
      return;
    event.preventDefault();
    setOpen(false);
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? "instant"
      : "smooth";
    requestAnimationFrame(() => {
      document
        .getElementById(id)
        ?.querySelector<HTMLElement>("h1, h2")
        ?.focus({ preventScroll: true });
    });
    if (id === "home") window.scrollTo({ top: 0, behavior });
    else
      document.getElementById(id)?.scrollIntoView({ block: "start", behavior });
  };
  return (
    <Bar
      $scrolled={scrolled}
      $menuOpen={open}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <Container>
        <Row>
          <Logo
            href="#home"
            aria-label="Grace Darling home"
            onClick={(event) => navigate(event, "home")}
          >
            <picture>
              <source
                media="(max-width: 650px)"
                srcSet={`${base}images/studio-logo-mobile.webp`}
                type="image/webp"
              />
              <img
                src={`${base}images/studio-logo.svg`}
                alt="Golden Mustang Studio"
              />
            </picture>
          </Logo>
          <Nav id="main-navigation" $open={open} aria-label="Main navigation">
            {navigation.map(([label, id]) => (
              <a
                key={id}
                href={"#" + id}
                onClick={(event) => navigate(event, id)}
                aria-current={active === id ? "location" : undefined}
              >
                {label}
              </a>
            ))}
          </Nav>
          <MenuButton
            ref={menuButton}
            aria-controls="main-navigation"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </MenuButton>
        </Row>
      </Container>
    </Bar>
  );
}
