function ApiForm({
  url,
  setUrl,
  checkAPI,
  clearData
}) {

  return (

    <div className="form-container">

      <input
        type="text"
        placeholder="Enter API URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="input-box"
      />

      <button
        onClick={checkAPI}
        className="check-btn"
      >
        Check API
      </button>

      <button
        onClick={clearData}
        className="clear-btn"
      >
        Clear
      </button>

    </div>
  );
}

export default ApiForm;