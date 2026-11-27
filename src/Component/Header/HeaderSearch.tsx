import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import moment from "moment";
import { useActiveMatches } from "../../Common/uc/useActiveMatches";

const MIN_CHARS = 2;

/** Matching events; mounted only while there is a query so the match list is fetched lazily. */
const SearchResults = ({ query, onPick }: { query: string; onPick: () => void }) => {
  const { activeMatches } = useActiveMatches();
  const needle = query.trim().toLowerCase();
  const results = activeMatches.filter((m: any) =>
    String(m.matchName || "").toLowerCase().includes(needle)
  );

  return (
    <div className="search-list">
      {results.length ? (
        results.map((match: any) => (
          <Link
            key={match.matchId}
            to={`/main/match-deatils/${match.matchId}`}
            onClick={onPick}>
            <div className="search-list-item">
              <div className="search-game-name">
                <b>{match.matchName}</b>
              </div>
              <div className="search-game-date">
                {moment(match.openDate).format("DD/MM/YYYY HH:mm:ss")}
              </div>
            </div>
          </Link>
        ))
      ) : (
        <div className="search-list-item">No real-time records found</div>
      )}
    </div>
  );
};

/**
 * unicric7 header search: a magnifier that expands a 150px input (vendor
 * `.search-box` / `.search-input-show` styles) and lists matching events.
 */
const HeaderSearch = ({ label }: { label: string }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = () => {
    setOpen(false);
    setQuery("");
  };

  useEffect(() => {
    if (!open) return undefined;
    inputRef.current?.focus();
    const handleOutside = (event: MouseEvent | TouchEvent) => {
      if (!boxRef.current?.contains(event.target as Node)) close();
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
    };
  }, [open]);

  return (
    <div className="search-box" ref={boxRef}>
      <input
        ref={inputRef}
        type="search"
        placeholder="Search here"
        className={`form-control ${open ? "search-input-show" : ""}`.trim()}
        value={query}
        tabIndex={open ? 0 : -1}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") close();
        }}
      />
      <button
        type="button"
        className="btn p-0 border-0 bg-transparent"
        aria-label={label}
        aria-expanded={open}
        onClick={() => (open ? close() : setOpen(true))}>
        <i className="fas fa-search-plus" />
      </button>
      {open && query.trim().length >= MIN_CHARS ? (
        <SearchResults query={query} onPick={close} />
      ) : null}
    </div>
  );
};

export default HeaderSearch;
