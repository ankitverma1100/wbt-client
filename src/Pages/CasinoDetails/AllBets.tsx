const AllBets = ({ betList }: { betList: any }) => {
  const rows = betList?.data ?? [];
  const totalAmount = rows.reduce((sum: number, item: any) => sum + (Number(item?.pnl) || 0), 0);

  return (
    <>
      <div className="matched-bet-title d-flex justify-content-between">
        <span>Casino Bet List</span>
        <span>
          P/L:{" "}
          <span className={totalAmount > 0 ? "text-success" : "text-danger"}>
            {totalAmount.toFixed(2)}
          </span>
        </span>
      </div>
      <div className="table-responsive">
        <table className="table table-bordered table-striped mb-0">
          <thead>
            <tr>
              <th>Team</th>
              <th>Mode</th>
              <th className="text-end">Rate</th>
              <th className="text-end">Amount</th>
              <th>Result</th>
              <th>Date &amp; Time</th>
            </tr>
          </thead>
          <tbody>
            {rows.length ? (
              rows.map((items: any, index: number) => (
                <tr key={index}>
                  <td>{items?.selectionName}</td>
                  <td>{items?.back ? "Back" : "Lay"}</td>
                  <td className="text-end">{items?.odds}</td>
                  <td className="text-end">{items?.stake}</td>
                  <td>{items?.result}</td>
                  <td className="text-nowrap">{items?.date}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="text-center">
                  No bets
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default AllBets;
