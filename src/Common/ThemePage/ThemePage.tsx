import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle, FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";
import { PREVIEW_THEME_PARAM, resolveThemePreset } from "../../uc/theme";
import { PREVIEW_UI_PARAM, getUiMode, setUiMode, type UiMode } from "../../uiMode";
import { themeName } from "../../Pages/CasinoDetails/Constant";
import "./themePage.scss";

/**
 * Theme page (/main/theme), shared by the new and the classic UI.
 * Two looks: Diamond (the new UI, in the site's colours from .env) and Antpro
 * (the original UI). Players flip with ‹ ›, see a live phone preview of the
 * home page, and switch with "Use this theme" (a reload, so only that UI's
 * CSS loads). Styles only use react-icons and fallback CSS variables, so the
 * page also works in the classic UI (no Font Awesome, no unicric tokens there).
 */

interface ThemeOption {
  key: UiMode;
  ui: UiMode;
  preset?: string;
  name: string;
  note: string;
}

const OPTIONS: ThemeOption[] = [
  {
    key: "new",
    ui: "new",
    preset: resolveThemePreset(themeName),
    name: "Diamond",
    note: "New look",
  },
  { key: "classic", ui: "classic", name: "Antpro", note: "Original look" },
];

const previewSrc = (option: ThemeOption) => {
  const params = new URLSearchParams({ [PREVIEW_UI_PARAM]: option.ui });
  if (option.preset) params.set(PREVIEW_THEME_PARAM, option.preset);
  return `/main/dashboard?${params}`;
};

/**
 * The real home page in an iframe, scaled into a phone frame. Not clickable
 * (links inside could log the player out or change the saved UI); the frame
 * scrolls instead. A colour change inside the same UI is applied to the
 * loaded page directly rather than reloading it.
 */
const ThemePreview = ({ option }: { option: ThemeOption }) => {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const optionRef = useRef(option);
  optionRef.current = option;
  const [frame, setFrame] = useState(() => ({ ui: option.ui, src: previewSrc(option) }));
  const [loading, setLoading] = useState(true);

  const paintPreset = () => {
    const preset = optionRef.current.preset;
    const doc = frameRef.current?.contentDocument;
    if (preset && doc) doc.documentElement.dataset.theme = preset;
  };

  useEffect(() => {
    if (option.ui !== frame.ui) {
      setLoading(true);
      setFrame({ ui: option.ui, src: previewSrc(option) });
    } else if (!loading) {
      paintPreset();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [option.key]);

  return (
    <div className="theme-phone" aria-label={`Preview of ${option.name}`}>
      <div className="theme-phone__notch" />
      <div className="theme-phone__screen">
        <div className="theme-phone__canvas">
          <iframe
            ref={frameRef}
            key={frame.src}
            src={frame.src}
            title="Theme preview"
            tabIndex={-1}
            onLoad={() => {
              paintPreset();
              setLoading(false);
            }}
          />
        </div>
        {loading ? (
          <div className="theme-phone__loading">
            <span className="theme-phone__spinner" />
          </div>
        ) : null}
      </div>
    </div>
  );
};

const ThemePage = () => {
  const nav = useNavigate();
  const currentKey = getUiMode();
  const [index, setIndex] = useState(() =>
    Math.max(0, OPTIONS.findIndex((item) => item.key === currentKey))
  );

  const option = OPTIONS[index];
  const isCurrent = option.key === currentKey;
  const step = (delta: number) =>
    setIndex((prev) => (prev + delta + OPTIONS.length) % OPTIONS.length);

  // The page covers the whole screen: stop the site underneath from scrolling
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  const close = () => {
    if ((window.history.state?.idx ?? 0) > 0) nav(-1);
    else nav("/main/dashboard");
  };

  const apply = () => setUiMode(option.ui, "/main/dashboard");

  return (
    <div className="theme-page" role="dialog" aria-modal="true" aria-label="Theme">
      <div className="theme-page__bar">
        <button type="button" className="theme-page__close" aria-label="Close" onClick={close}>
          <FaTimes />
        </button>
        <h1>Theme</h1>
      </div>

      <div className="theme-page__body">
        <div className="theme-switcher">
          <button
            type="button"
            className="theme-switcher__arrow"
            aria-label="Previous theme"
            onClick={() => step(-1)}>
            <FaChevronLeft />
          </button>
          <div className="theme-switcher__label" aria-live="polite">
            <div className="theme-switcher__name">{option.name}</div>
            <div className="theme-switcher__note">
              {isCurrent ? (
                <span className="is-current">
                  <FaCheckCircle /> Current theme
                </span>
              ) : (
                option.note
              )}
              <span className="theme-switcher__count">
                {index + 1}/{OPTIONS.length}
              </span>
            </div>
          </div>
          <button
            type="button"
            className="theme-switcher__arrow"
            aria-label="Next theme"
            onClick={() => step(1)}>
            <FaChevronRight />
          </button>
        </div>

        <ThemePreview option={option} />
      </div>

      <div className="theme-page__footer">
        <button type="button" className="theme-page__apply" disabled={isCurrent} onClick={apply}>
          {isCurrent ? "This is your theme" : "Use this theme"}
        </button>
      </div>
    </div>
  );
};

export default ThemePage;
