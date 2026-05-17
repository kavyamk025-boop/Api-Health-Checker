import { useState } from "react";
import axios from "axios";

import Header from "../components/Header";
import ApiForm from "../components/ApiForm";
import StatusCard from "../components/StatusCard";
import HistoryPanel from "../components/HistoryPanel";

function Dashboard() {

  const [url, setUrl] = useState("");

  const [result, setResult] = useState(null);

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const [history, setHistory] = useState([]);


  const checkAPI = async () => {

    if (!url) {
      setError("Please enter API URL");
      return;
    }

    setLoading(true);
    setError("");

    try {

      const response = await axios.post(
        "http://127.0.0.1:5000/check-api",
        {
          url: url
        }
      );

      setResult(response.data);

      setHistory([
        {
          url: url,
          status: response.data.status,
          code: response.data.status_code,
          time: response.data.response_time
        },
        ...history
      ]);

    }

    catch(error) {

      setError("API Failed or Server Down");

    }

    finally {
      setLoading(false);
    }
  };


  const clearData = () => {

    setUrl("");
    setResult(null);
    setError("");

  };


  return (

    <div className="container">

      <Header />

      <ApiForm
        url={url}
        setUrl={setUrl}
        checkAPI={checkAPI}
        clearData={clearData}
      />

      {loading && (
        <div className="loading">
          Checking API...
        </div>
      )}

      {error && (
        <div className="error-box">
          {error}
        </div>
      )}

      {result && (
        <StatusCard result={result} />
      )}

      <HistoryPanel history={history} />

    </div>
  );
}

export default Dashboard;