function StatusCard({ result }) {

  return (

    <div className="status-card">

      <h2>
        API Status
      </h2>

      <div className="status-row">

        <span>Status</span>

        <span
          className={
            result.status === "UP"
            ? "green"
            : "red"
          }
        >
          {result.status}
        </span>

      </div>

      <div className="status-row">
        <span>Status Code</span>
        <span>{result.status_code}</span>
      </div>

      <div className="status-row">
        <span>Response Time</span>
        <span>{result.response_time}s</span>
      </div>

    </div>
  );
}

export default StatusCard;