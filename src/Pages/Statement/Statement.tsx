import { useEffect, useState } from "react";
import dayjs from "dayjs";
import moment from "moment";
import { useGetUserchpdtlMutation } from "../../store/service/userServices/userServices";
import ReportCard from "../../Common/uc/ReportCard";
import Pagination from "../../Common/uc/Pagination";

const FILTERS = [
  { value: "ALL", label: "All" },
  { value: "PNL", label: "P&L" },
  { value: "ACCOUNT", label: "Account" },
];

const Statement = () => {
  const [fromDate, setFromDate] = useState(
    dayjs().subtract(7, "day").format("YYYY-MM-DD")
  );
  const [toDate, setToDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [filterType, setFilterType] = useState("ALL");
  const [trigger, { data, isLoading }] = useGetUserchpdtlMutation();
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => {
    trigger({ detailType: filterType, fromDate, toDate, userId: "" });
    setCurrentPage(1);
  }, [filterType, fromDate, toDate]);

  const rows = data?.data || [];
  const totalEntries = rows.length;
  const totalPages = Math.ceil(totalEntries / rowsPerPage);
  const paginatedData = rows.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  return (
    <ReportCard title={`Account Statement (${totalEntries})`} mainMenu>
      <div className="report-form account-statement-form">
        <div className="row row5">
          <div className="col-lg-2 col-md-3 col-6 account-statement-date">
            <div className="mb-2 custom-datepicker">
              <input
                type="date"
                className="form-control"
                value={fromDate}
                max={toDate}
                onChange={(event) => event.target.value && setFromDate(event.target.value)}
              />
            </div>
          </div>
          <div className="col-lg-2 col-md-3 col-6 account-statement-date">
            <div className="mb-2 custom-datepicker">
              <input
                type="date"
                className="form-control"
                value={toDate}
                min={fromDate}
                onChange={(event) => event.target.value && setToDate(event.target.value)}
              />
            </div>
          </div>
          <div className="col-lg-3 col-md-4">
            <div className="mb-2 btn-group w-100" role="group" aria-label="Statement type">
              {FILTERS.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  className={`btn ${
                    filterType === filter.value ? "btn-primary" : "btn-outline-secondary"
                  }`}
                  onClick={() => setFilterType(filter.value)}>
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="row row5 mt-2 justify-content-between">
          <div className="col-lg-2 col-6">
            <div className="mb-2 input-group position-relative">
              <span className="me-2">Show</span>
              <select
                className="form-select"
                value={rowsPerPage}
                onChange={(event) => {
                  setRowsPerPage(Number(event.target.value));
                  setCurrentPage(1);
                }}>
                {[10, 25, 50, 100].map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
              <span className="ms-2">Entries</span>
            </div>
          </div>
        </div>

        {/* Phones: card per entry so credit/debit/balance are always visible. */}
        <div className="ledger-cards statement-cards mt-2 d-md-none">
          {isLoading ? (
            <div className="ledger-card-empty">Loading...</div>
          ) : paginatedData.length ? (
            paginatedData.map((item: any, index: number) => {
              const credit = Number(item?.credit) || 0;
              const debit = Number(item?.debit) || 0;
              const closing = Number(item?.closing) || 0;
              return (
                <div key={index} className="ledger-card">
                  <div className="ledger-card-main">
                    <span className="ledger-card-title">{item?.description}</span>
                    <span className="ledger-card-meta">
                      {moment(item?.date).format("DD MMM YY, hh:mm A")}
                    </span>
                  </div>
                  <div className="ledger-card-amounts">
                    <span
                      className={
                        credit ? "text-success" : debit ? "text-danger" : ""
                      }>
                      {credit
                        ? `+${credit.toFixed(2)}`
                        : debit
                          ? `-${Math.abs(debit).toFixed(2)}`
                          : "0.00"}
                    </span>
                    <span
                      className={`ledger-card-balance ${
                        closing < 0 ? "text-danger" : "text-success"
                      }`}>
                      {closing.toFixed(2)}
                    </span>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="ledger-card-empty">No records found</div>
          )}
        </div>

        <div className="mt-2 table-responsive d-none d-md-block">
          <table className="table table-bordered table-striped account-statement-table">
            <thead>
              <tr>
                <th className="report-date">Date</th>
                <th className="account-statement-remark-column">Description</th>
                <th className="report-amount text-end">Credit</th>
                <th className="report-amount text-end">Debit</th>
                <th className="report-amount text-end">Comm+</th>
                <th className="report-amount text-end">Balance</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="text-center">
                    Loading...
                  </td>
                </tr>
              ) : paginatedData.length ? (
                paginatedData.map((item: any, index: number) => (
                  <tr key={index}>
                    <td className="report-date text-nowrap">
                      {moment(item?.date).format("DD MMM YY")}
                    </td>
                    <td className="account-statement-remark-column">
                      {item?.description}
                    </td>
                    <td className="report-amount text-end text-success">
                      {item?.credit?.toFixed(2)}
                    </td>
                    <td className="report-amount text-end text-danger">
                      {item?.debit?.toFixed(2)}
                    </td>
                    <td className="report-amount text-end">0.00</td>
                    <td
                      className={`report-amount text-end ${
                        Number(item?.closing) < 0 ? "text-danger" : "text-success"
                      }`}>
                      {item?.closing?.toFixed(2)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center">
                    No records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </ReportCard>
  );
};

export default Statement;
