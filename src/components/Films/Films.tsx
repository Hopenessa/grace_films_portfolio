import { Fragment, useContext, useState, useRef, useEffect, useCallback } from "react";
import { AssetBase, useBrowserLayoutEffect } from "../../shared/assetBase";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";
import { films, screenplayExcerptHash } from "../../data/portfolio";
import styled from "styled-components";
import { Container } from "../Shared/Container/Container";
import { ScreenReaderText } from "../Shared/ScreenReaderText/ScreenReaderText";
import SectionHeading from "../Shared/SectionHeading/SectionHeading";
import {
  Section,
  Heading,
  Track,
  Card,
  Preview,
  SelectCard,
  Details,
  Meta,
  FilmCopy,
  FilmCounter,
  FilmIndex,
  IndexItem,
  Arrows,
} from "./Films.styles";
const FilmActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 4px 19px;
  margin-top: 10px;
  a {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    min-height: 44px;
    border-bottom: 1px solid #78673e;
    color: var(--color-gold);
    font-size: 14px;
    text-decoration: none;
  }
  a + a { color: #e8e4d8; border-color: #525548; }
  a:hover, a:focus-visible { color: var(--color-gold); border-color: var(--color-gold); }
`;
const indexFromUrl = () => {
  const { hash, search } = window.location;
  if (hash && hash !== "#films") return -1;
  const id = new URLSearchParams(search).get("film");
  return films.findIndex((film) => film.id === id);
};

export default function Films() {
  const base = useContext(AssetBase);
  const [selected, setSelected] = useState(0);
  const selectedRef = useRef(selected);
  const region = useRef<HTMLElement>(null);
  const transition = useRef<{
    from: number;
    positions: Map<string, DOMRect>;
  } | null>(null);
  const activeAnimations = useRef<Animation[]>([]);

  const choose = useCallback((getNext: (current: number) => number, updateUrl = true) => {
    const next = getNext(selectedRef.current);
    if (updateUrl && indexFromUrl() !== next) {
      const url = new URL(window.location.href);
      url.searchParams.set("film", films[next].id);
      url.hash = "";
      window.history.replaceState(window.history.state, "", url);
    }
    if (next === selectedRef.current) return;
    const positions = new Map<string, DOMRect>();
    const el = region.current;
    if (el && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Read the painted positions, even if a previous transition is in flight.
      for (const poster of el.querySelectorAll<HTMLElement>("[data-film-poster]")) {
        const rect = poster.getBoundingClientRect();
        if (rect.width && poster.dataset.filmPoster)
          positions.set(poster.dataset.filmPoster, rect);
      }
    }
    const from = el?.querySelector<HTMLElement>("[data-active-film-index]")
      ?.dataset.activeFilmIndex;
    transition.current = { from: Number(from ?? 0), positions };
    selectedRef.current = next;
    setSelected(next);
  }, []);

  const move = useCallback((n: number) =>
    choose((s) => (s + n + films.length) % films.length), [choose]);

  useEffect(() => {
    let frame = 0;
    const followFilmLink = () => {
      const index = indexFromUrl();
      if (index < 0) return;
      choose(() => index, false);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (indexFromUrl() === index) {
          region.current?.scrollIntoView({ block: "start", behavior: "instant" });
        }
      });
    };
    followFilmLink();
    window.addEventListener("hashchange", followFilmLink);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", followFilmLink);
    };
  }, [choose]);

  useBrowserLayoutEffect(() => {
    const pending = transition.current;
    transition.current = null;
    activeAnimations.current.forEach((animation) => animation.cancel());
    activeAnimations.current = [];
    if (!pending?.positions.size || !region.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const forward = (selected - pending.from + films.length) % films.length;
    const direction = forward <= films.length / 2 ? 1 : -1;
    const targets = Array.from(region.current.querySelectorAll<HTMLElement>("[data-film-poster]"),
      (poster) => ({ poster, target: poster.getBoundingClientRect() }));
    for (const { poster, target } of targets) {
      if (!target.width || typeof poster.animate !== "function") continue;
      const previous = pending.positions.get(poster.dataset.filmPoster ?? "");
      const isLead = poster.hasAttribute("data-selected-film");
      const x = previous ? previous.x - target.x : direction * (isLead ? 16 : 9);
      const y = previous ? previous.y - target.y : 5;
      const scale = previous ? previous.width / target.width : isLead ? 0.985 : 0.98;
      if (Math.abs(x) < 1 && Math.abs(y) < 1 && Math.abs(scale - 1) < 0.01) continue;
      const movingBetweenSlots = !!previous && Math.abs(x) > 24;
      const turn = movingBetweenSlots ? Math.sign(x) * 2.5 : 0;
      const animation = poster.animate(
        [
          { transform: `translate(${x}px, ${y}px) scale(${scale}) rotate(${turn}deg)`, opacity: previous ? 1 : 0.72 },
          { transform: "translate(0, 0) scale(1) rotate(0deg)", opacity: 1 },
        ],
        { duration: movingBetweenSlots ? 440 : 300, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
      activeAnimations.current.push(animation);
    }
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stopMotion = (event: MediaQueryListEvent) => {
      if (event.matches) activeAnimations.current.forEach((animation) => animation.cancel());
    };
    motionPreference.addEventListener("change", stopMotion);
    return () => motionPreference.removeEventListener("change", stopMotion);
  }, [selected]);

  useEffect(() => () => {
    activeAnimations.current.forEach((animation) => animation.cancel());
  }, []);
  useEffect(() => {
    const el = region.current;
    if (!el) return;
    const keyboard = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("dialog")) return;
      if (
        !el.contains(document.activeElement) &&
        (e.target as HTMLElement).closest("a, button, input, textarea, select")
      )
        return;
      if (
        (!el.matches(":hover") && !el.contains(document.activeElement)) ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey
      )
        return;
      if (
        (e.target as HTMLElement).closest(
          'input, textarea, select, [contenteditable="true"]',
        )
      )
        return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const restoreFocus =
          document.activeElement?.closest("[data-film-card]");
        move(e.key === "ArrowRight" ? 1 : -1);
        if (restoreFocus) {
          requestAnimationFrame(() =>
            el
              .querySelector<HTMLAnchorElement>("a[data-watch-film]")
              ?.focus({ preventScroll: true }),
          );
        }
      }
    };
    window.addEventListener("keydown", keyboard);
    return () => {
      window.removeEventListener("keydown", keyboard);
    };
  }, [move]);
  const visible = [0, 1, 2]
    .slice(0, films.length)
    .map((n) => films[(selected + n) % films.length]);
  return (
    <Section id="films" ref={region} role="region" aria-label="Films">
      <Container>
        <Heading>
          <SectionHeading
            title="Films"
            eyebrow="01 / ON SCREEN"
            description="Character-driven horror and drama films."
          />
          <Arrows>
            <FilmCounter aria-hidden="true">
              {String(selected + 1).padStart(2, "0")} /{" "}
              {String(films.length).padStart(2, "0")}
            </FilmCounter>
            <button aria-label="Previous film" onClick={() => move(-1)}>
              <ChevronLeft aria-hidden="true" size={18} />
            </button>
            <button aria-label="Next film" onClick={() => move(1)}>
              <ChevronRight aria-hidden="true" size={18} />
            </button>
          </Arrows>
        </Heading>
        <div>
          <Track>
            {visible.map((film, i) => {
              const active = i === 0;
              const youtubeUrl = film.youtubeUrl;
              const preview = (
                <img
                  src={base + film.image}
                  alt={`${film.title} film preview`}
                  loading="lazy"
                />
              );
              const title = (
                <Meta>
                  <h3>{film.title}</h3>
                </Meta>
              );
              return (
                <Card key={i} $active={active} data-film-card
                  data-active-film-index={active ? selected : undefined}>
                  <Fragment key={film.id}>
                    {active ? (
                      <>
                        <Preview
                          as="a"
                          href={youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={-1}
                          data-selected-film
                          data-film-poster={film.id}
                          aria-describedby="selected-film-description"
                          aria-label={`Play ${film.title} on YouTube (opens in a new tab)`}
                        >
                          {preview}
                        </Preview>
                        <FilmCopy>
                          <span>Selected film</span>
                          {title}
                          <p id="selected-film-description">
                            {film.description}
                          </p>
                          <FilmActions>
                            <a data-watch-film href={youtubeUrl} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${film.title} on YouTube (opens in a new tab)`}>
                              <Play aria-hidden="true" size={14} fill="currentColor" strokeWidth={0} /> Watch on YouTube
                            </a>
                            {film.id === "the-milk" && (
                              <a href={screenplayExcerptHash} onClick={(event) => {
                                if (window.location.hash === screenplayExcerptHash && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                                  event.preventDefault();
                                  window.dispatchEvent(new HashChangeEvent("hashchange"));
                                }
                              }}>Read the script excerpt <span aria-hidden="true">→</span></a>
                            )}
                          </FilmActions>
                        </FilmCopy>
                      </>
                    ) : (
                      <SelectCard
                        type="button"
                        aria-label={`More about ${film.title}`}
                        onClick={() => {
                          choose(() => (selected + i) % films.length);
                          requestAnimationFrame(() =>
                            region.current
                              ?.querySelector<HTMLAnchorElement>(
                                "a[data-watch-film]",
                              )
                              ?.focus({ preventScroll: true }),
                          );
                          requestAnimationFrame(() =>
                            region.current?.scrollIntoView({
                              block: "start",
                              behavior: "instant",
                            }),
                          );
                        }}
                      >
                        <Preview data-film-poster={film.id}>{preview}</Preview>
                        {title}
                        <Details>
                          Film details{" "}
                          <ChevronRight aria-hidden="true" size={15} />
                        </Details>
                      </SelectCard>
                    )}
                  </Fragment>
                </Card>
              );
            })}
            <FilmIndex role="group" aria-label="Choose a film">
              {films.map((film, i) => (
                <IndexItem
                  type="button"
                  key={film.id}
                  aria-pressed={selected === i}
                  onClick={() => choose(() => i)}
                >
                  <img src={base + film.image} alt="" loading="lazy" width={160} height={90} />
                  <small aria-hidden="true">{String(i + 1).padStart(2, "0")}</small>
                  <span>{film.title}</span>
                </IndexItem>
              ))}
            </FilmIndex>
          </Track>
          <ScreenReaderText role="status" aria-live="polite" aria-atomic="true">
            Selected film: {films[selected].title}. Film {selected + 1} of{" "}
            {films.length}.
          </ScreenReaderText>
        </div>
      </Container>
    </Section>
  );
}
