import {
  useState,
  useCallback,
  useEffect,
  useContext,
  useRef,
  lazy,
  Suspense,
} from "react";
import {
  FileText,
  Download,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Minus,
  Plus,
  RotateCcw,
  Play,
} from "lucide-react";
import { AssetBase, useBrowserLayoutEffect } from "../../shared/assetBase";
import { films, screenplays } from "../../data/portfolio";
import { screenplayExcerptEvent } from "../../shared/portfolioNavigation";
import { Container } from "../Shared/Container/Container";
import { ScreenReaderText } from "../Shared/ScreenReaderText/ScreenReaderText";
import SectionHeading from "../Shared/SectionHeading/SectionHeading";
import {
  Section,
  Layout,
  Item,
  Select,
  Links,
  Paper,
  Toolbar,
  Cover,
  List,
  ListNavigation,
  PageSurface,
  ReaderDialog,
  ZoomControls,
  PageSheet,
  PageColors,
} from "./Screenplays.styles";
const SCREENPLAYS_PER_PAGE = 3;
const PdfPreview = lazy(() => import("../PdfPreview/PdfPreview"));
export default function Screenplays() {
  const base = useContext(AssetBase);
  const horizontalScroll = useRef({ manual: false, left: 0 });
  const surface = useRef<HTMLDivElement>(null);
  const inlineReader = useRef<HTMLDivElement>(null);
  const [coverNearViewport, setCoverNearViewport] = useState(false);
  useEffect(() => {
    const reader = inlineReader.current;
    if (!reader || coverNearViewport) return;
    if (!("IntersectionObserver" in window)) {
      setCoverNearViewport(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setCoverNearViewport(true);
        observer.disconnect();
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(reader);
    return () => observer.disconnect();
  }, [coverNearViewport]);
  const expandButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [fit, setFit] = useState<"page" | "width">("page");
  const [bolder, setBolder] = useState(() => {
    try {
      return localStorage.getItem("screenplay-bolder-text") === "true";
    } catch {
      return false;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("screenplay-bolder-text", String(bolder));
    } catch {
      return;
    }
  }, [bolder]);
  const [pageTone, setPageTone] = useState<"white" | "warm">(() => {
    try {
      return localStorage.getItem("screenplay-page-tone") === "warm"
        ? "warm"
        : "white";
    } catch {
      return "white";
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("screenplay-page-tone", pageTone);
    } catch {
      return;
    }
  }, [pageTone]);
  const [pageWidth, setPageWidth] = useState(420);
  useEffect(() => {
    if (!expanded || !surface.current) return;
    const element = surface.current;
    const measure = () => {
      const availableHeight = element.clientHeight - 2;
      const availableWidth = element.clientWidth - 2;
      setPageWidth(Math.max(1, fit === "width"
        ? availableWidth
        : Math.min(availableWidth, availableHeight / Math.SQRT2)));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    measure();
    return () => observer.disconnect();
  }, [expanded, fit]);
  const fitReader = (mode: "page" | "width") => {
    horizontalScroll.current = { manual: false, left: 0 };
    if (surface.current) surface.current.scrollTop = 0;
    setFit(mode);
    setZoom(1);
  };
  const openReader = () => {
    fitReader(window.matchMedia("(max-width: 650px)").matches ? "width" : "page");
    setExpanded(true);
  };
  const closeReader = () => {
    setExpanded(false);
    setZoom(1);
    horizontalScroll.current = { manual: false, left: 0 };
    requestAnimationFrame(() =>
      expandButton.current?.focus({ preventScroll: true }),
    );
  };
  useEffect(() => {
    if (!expanded) return;
    const element = dialog.current;
    if (!element) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element.showModal();
    closeButton.current?.focus();
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [expanded]);
  const [active, setActive] = useState(0);
  const [page, setPage] = useState(screenplays[0].cover ? 0 : 1);
  useEffect(() => {
    if (surface.current) surface.current.scrollTop = 0;
  }, [page, expanded]);
  useBrowserLayoutEffect(() => {
    const element = surface.current;
    if (!expanded || !element || horizontalScroll.current.manual) return;
    element.scrollLeft = Math.max(
      0,
      (element.scrollWidth - element.clientWidth) / 2,
    );
    horizontalScroll.current.left = element.scrollLeft;
  }, [expanded, zoom, pageWidth, page]);
  const current = screenplays[active];
  const choose = useCallback((i: number, excerpt = false) => {
    setActive(i);
    setPage(excerpt || !screenplays[i].cover ? 1 : 0);
    setMaxPages(screenplays[i].pageCount);
  }, []);
  const presentExcerpt = useCallback((i: number) => {
    choose(i, true);
    requestAnimationFrame(() => {
      inlineReader.current?.focus({ preventScroll: true });
      inlineReader.current?.scrollIntoView({ block: "start" });
    });
  }, [choose]);
  useEffect(() => {
    const showExcerpt = () => {
      const i = screenplays.findIndex(({ id }) => id === "the-milk-script");
      if (i >= 0) presentExcerpt(i);
    };
    window.addEventListener(screenplayExcerptEvent, showExcerpt);
    return () => window.removeEventListener(screenplayExcerptEvent, showExcerpt);
  }, [presentExcerpt]);
  const [maxPages, setMaxPages] = useState(screenplays[0].pageCount);
  const onPdfLoad = useCallback((count: number) => {
    setMaxPages(count);
    setPage((p) => Math.min(p, count));
  }, []);
  const group = Math.floor(active / SCREENPLAYS_PER_PAGE);
  const groupStart = group * SCREENPLAYS_PER_PAGE;
  const groupCount = Math.ceil(screenplays.length / SCREENPLAYS_PER_PAGE);
  const visibleScreenplays = screenplays.slice(groupStart, groupStart + SCREENPLAYS_PER_PAGE);
  const pageContent = (
    <>
      {page === 0 && current.cover ? (
        <>
          <Cover
            src={expanded || coverNearViewport ? base + current.cover : undefined}
            style={!expanded && !coverNearViewport ? { visibility: "hidden" } : undefined}
            alt={`${current.title} screenplay cover`}
            loading={expanded ? "eager" : "lazy"}
            decoding="async"
            width={current.cover.endsWith("bloodstock-cover.webp") ? 718 : 528}
            height={current.cover.endsWith("bloodstock-cover.webp") ? 1080 : 800}
          />
        </>
      ) : (
        <Suspense fallback={<p role="status">Loading preview...</p>}>
          <PdfPreview
            key={current.id}
            url={base + current.previewPdf}
            page={page}
            onLoad={onPdfLoad}
            bolder={bolder}
            warm={pageTone === "warm" && page > 0}
          />
        </Suspense>
      )}
    </>
  );
  const reader = (
    <>
      <Toolbar>
        <span id={expanded ? "reader-title" : undefined}>{current.title}</span>
        <div>
          <small aria-live="polite">
            {page === 0 ? "Cover" : `${page} / ${maxPages}`}
          </small>
          <button
            disabled={page === (current.cover ? 0 : 1)}
            aria-label="Previous page"
            onClick={() => setPage((p) => p - 1)}
          >
            <ChevronLeft aria-hidden="true" size={16} />
          </button>
          <button
            disabled={page >= maxPages}
            aria-label="Next page"
            onClick={() => setPage((p) => p + 1)}
          >
            <ChevronRight aria-hidden="true" size={16} />
          </button>
          <button
            ref={expanded ? closeButton : expandButton}
            type="button"
            aria-label={
              expanded ? "Close screenplay reader" : "Expand to read"
            }
            onClick={expanded ? closeReader : openReader}
          >
            {expanded ? (
              <X aria-hidden="true" size={17} />
            ) : (
              <><Maximize2 aria-hidden="true" size={17} /><span>Expand to read</span></>
            )}
          </button>
        </div>
      </Toolbar>
      {expanded && (
        <ZoomControls aria-label="Page zoom">
          <button
            type="button"
            aria-label="Zoom out"
            disabled={zoom <= 1}
            onClick={() => setZoom((value) => Math.max(1, value - 0.25))}
          >
            <Minus aria-hidden="true" size={17} />
          </button>
          <span aria-live="polite">{Math.round(zoom * 100)}%</span>
          <button
            type="button"
            aria-label="Zoom in"
            disabled={zoom >= 3}
            onClick={() => setZoom((value) => Math.min(3, value + 0.25))}
          >
            <Plus aria-hidden="true" size={17} />
          </button>
          <button
            type="button"
            aria-label="Fit whole page"
            aria-pressed={fit === "page" && zoom === 1}
            onClick={() => fitReader("page")}
          >
            <RotateCcw aria-hidden="true" size={16} />
            Fit page
          </button>
          <button type="button" aria-pressed={fit === "width" && zoom === 1} onClick={() => fitReader("width")}>
            Fit width
          </button>
          <PageColors role="group" aria-label="Page background">
            <button
              type="button"
              aria-label="White page"
              title="White"
              aria-pressed={pageTone === "white"}
              onClick={() => setPageTone("white")}
            >
              <span data-tone="white" aria-hidden="true" /> White
            </button>
            <button
              type="button"
              aria-label="Warm page"
              title="Warm"
              aria-pressed={pageTone === "warm"}
              onClick={() => setPageTone("warm")}
            >
              <span data-tone="warm" aria-hidden="true" /> Warm
            </button>
          </PageColors>
          <PageColors role="group" aria-label="Text weight">
            <button
              type="button"
              aria-label="Classic text"
              aria-pressed={!bolder}
              onClick={() => setBolder(false)}
            >
              Classic
            </button>
            <button
              type="button"
              aria-label="Bolder text"
              aria-pressed={bolder}
              onClick={() => setBolder(true)}
            >
              <strong>Bolder</strong>
            </button>
          </PageColors>
        </ZoomControls>
      )}
      {expanded && (
        <ScreenReaderText id="reader-keyboard-help">
          Use left and right arrow keys to change pages, and up and down arrow
          keys to scroll the current page. Press Escape to close the reader.
        </ScreenReaderText>
      )}
      <PageSurface
        ref={surface}
        $expanded={expanded}
        onScroll={(event) => {
          if (!expanded) return;
          const left = event.currentTarget.scrollLeft;
          if (Math.abs(left - horizontalScroll.current.left) > 0.5) {
            horizontalScroll.current.manual = true;
          }
          horizontalScroll.current.left = left;
        }}
      >
        {expanded ? (
          <PageSheet
            $width={pageWidth * zoom}
            $warm={pageTone === "warm" && page > 0}
          >
            {pageContent}
          </PageSheet>
        ) : (
          pageContent
        )}
      </PageSurface>
    </>
  );
  return (
    <Section id="screenplays">
      <Container>
        <SectionHeading
          title="Screenplays"
          eyebrow="On the page"
          description="Original stories for film, television, and theatre."
        />
        <Layout>
          <List>
            {groupCount > 1 && (
              <ListNavigation aria-label="Screenplay list pages">
                <button
                  type="button"
                  aria-label="Previous screenplay list page"
                  disabled={group === 0}
                  onClick={() => choose(groupStart - SCREENPLAYS_PER_PAGE)}
                >
                  <ChevronLeft aria-hidden="true" size={18} />
                </button>
                <span role="status">
                  {group + 1} / {groupCount}
                </span>
                <button
                  type="button"
                  aria-label="Next screenplay list page"
                  disabled={group === groupCount - 1}
                  onClick={() => choose(groupStart + SCREENPLAYS_PER_PAGE)}
                >
                  <ChevronRight aria-hidden="true" size={18} />
                </button>
              </ListNavigation>
            )}
            <div
              role="group"
              aria-label="Choose screenplay"
              onKeyDown={(e) => {
                if (!(e.target as HTMLElement).closest('button[id^="tab-"]'))
                  return;
                if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                  e.preventDefault();
                  const i =
                    (active +
                      (e.key === "ArrowDown" ? 1 : -1) +
                      screenplays.length) %
                    screenplays.length;
                  choose(i);
                  requestAnimationFrame(() =>
                    document
                      .getElementById("tab-" + screenplays[i].id)
                      ?.focus(),
                  );
                }
              }}
            >
              {visibleScreenplays.map((s, offset) => {
                const i = groupStart + offset;
                return (
                  <Item
                    key={s.id}
                    $active={i === active}
                    onClick={(event) => {
                      if ((event.target as HTMLElement).closest("a, button"))
                        return;
                      choose(i);
                    }}
                  >
                    <Select
                      id={"tab-" + s.id}
                      aria-pressed={active === i}
                      aria-controls="screenplay-panel"
                      onClick={() => choose(i)}
                    >
                      <h3>{s.title}</h3>
                      <small>{s.genre}</small>
                    </Select>
                    <p>{s.description}</p>
                    <Links>
                      <button type="button" onClick={() => presentExcerpt(i)} aria-label={`Read preview: ${s.title} here`}>
                        <FileText aria-hidden="true" size={17} /> Read preview
                      </button>
                      <a
                        href={base + s.previewPdf}
                        aria-label={`Read ${s.title} ${s.fullTeaser ? "pilot teaser" : "10-page preview"} (PDF, opens in a new tab)`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Open PDF
                      </a>
                      <a
                        href={base + s.previewPdf}
                        download
                        aria-label={`Download ${s.title} ${s.fullTeaser ? "pilot teaser" : "10-page preview"} PDF`}
                      >
                        <Download aria-hidden="true" size={17} /> Download
                      </a>
                      {s.id === "the-milk-script" && (
                        <a href={films[0].youtubeUrl} target="_blank" rel="noopener noreferrer" aria-label="Watch The Milk on YouTube (opens in a new tab)">
                          <Play aria-hidden="true" size={15} /> Watch the film
                        </a>
                      )}
                    </Links>
                  </Item>
                );
              })}
            </div>
          </List>
          <Paper
            id="screenplay-panel"
            ref={inlineReader}
            tabIndex={-1}
            role="region"
            aria-labelledby={"tab-" + current.id}
          >
            {!expanded && reader}
          </Paper>
        </Layout>
      </Container>
      {expanded && (
        <ReaderDialog
          ref={dialog}
          aria-labelledby="reader-title"
          aria-describedby="reader-keyboard-help"
          onCancel={closeReader}
          onClose={closeReader}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              const rect = event.currentTarget.getBoundingClientRect();
              if (
                event.clientX < rect.left ||
                event.clientX > rect.right ||
                event.clientY < rect.top ||
                event.clientY > rect.bottom
              ) {
                closeReader();
              }
            }
          }}
          onKeyDown={(event) => {
            if (event.altKey || event.ctrlKey || event.metaKey) return;
            if (
              (event.target as HTMLElement).closest(
                "input, textarea, select, [contenteditable]",
              )
            )
              return;
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              const firstPage = current.cover ? 0 : 1;
              const direction = event.key === "ArrowRight" ? 1 : -1;
              setPage((value) =>
                Math.max(firstPage, Math.min(maxPages, value + direction)),
              );
            }
            if (event.key === "ArrowUp" || event.key === "ArrowDown") {
              event.preventDefault();
              surface.current?.scrollBy({
                top: event.key === "ArrowDown" ? 80 : -80,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                  .matches
                  ? "instant"
                  : "smooth",
              });
            }
          }}
        >
          {reader}
        </ReaderDialog>
      )}
    </Section>
  );
}
