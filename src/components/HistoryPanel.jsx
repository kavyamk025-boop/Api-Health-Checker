function HistoryPanel({ history }) {

  return (

    <div className="history-panel">

      <h2>History</h2>

      {
        history.length === 0
        ?
        <p>No History Yet</p>
        :
        history.map((item, index) => (

          <div
            key={index}
            className="history-card"
          >

            <p>
              <strong>URL:</strong> {item.url}
            </p>

            <p>
              <strong>Status:</strong> {item.status}
            </p>

            <p>
              <strong>Code:</strong> {item.code}
            </p>

            <p>
              <strong>Time:</strong> {item.time}s
            </p>

          </div>

        ))
      }

    </div>
  );
}

export default HistoryPanel;