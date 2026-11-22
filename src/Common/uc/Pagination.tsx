import { useEffect, useState } from "react";

interface Props {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

/** Port of unicric's CustomPagination. */
const Pagination = ({ currentPage, totalPages, onPageChange }: Props) => {
  const pages = Math.max(totalPages, 1);
  const [goTo, setGoTo] = useState(String(currentPage));

  useEffect(() => setGoTo(String(currentPage)), [currentPage]);

  const commit = () => {
    const parsed = Math.trunc(Number(goTo));
    if (Number.isFinite(parsed) && parsed > 0) {
      const page = Math.min(pages, parsed);
      setGoTo(String(page));
      onPageChange(page);
    } else {
      setGoTo(String(currentPage));
    }
  };

  const atStart = currentPage <= 1;
  const atEnd = currentPage >= pages;

  return (
    <div className="custom-pagination mt-2">
      <div {...(atStart ? { disabled: true } : {})} onClick={() => !atStart && onPageChange(1)}>
        First
      </div>
      <div
        {...(atStart ? { disabled: true } : {})}
        onClick={() => !atStart && onPageChange(currentPage - 1)}>
        Previous
      </div>
      <div
        {...(atEnd ? { disabled: true } : {})}
        onClick={() => !atEnd && onPageChange(currentPage + 1)}>
        Next
      </div>
      <div {...(atEnd ? { disabled: true } : {})} onClick={() => !atEnd && onPageChange(pages)}>
        Last
      </div>
      <div>
        <span className="me-2">
          Page{" "}
          <b>
            {currentPage} of {pages}
          </b>
        </span>
        <span className="me-2">| Go to Page</span>
        <input
          className="form-control"
          type="number"
          aria-label="Go to page"
          min={1}
          max={pages}
          value={goTo}
          onChange={(event) => setGoTo(event.target.value)}
          onBlur={commit}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              commit();
            }
          }}
        />
      </div>
    </div>
  );
};

export default Pagination;
