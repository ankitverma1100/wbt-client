const Loder = () => {
  return (
    <div className="match-detail-loader" role="status" aria-label="Loading">
      <div className="bet-slip-loader">
        {Array.from({ length: 5 }).map((_, index) => (
          <span
            key={index}
            className={`bet-slip-loader-dot bet-slip-loader-dot-${index + 1}`}
            aria-hidden="true"
          />
        ))}
      </div>
    </div>
  );
};

export default Loder;
