import { useState } from "react";
import { getFlightByCode } from "../api/flightApi";
import FlightTable from "../components/FlightTable";

function SearchByCode() {
  const [code, setCode] = useState("");
  const [flights, setFlights] = useState([]);
  const [message, setMessage] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    setMessage(null);
    getFlightByCode(code)
      .then((res) => setFlights([res.data]))
      .catch((err) => {
        setFlights([]);
        setMessage({ type: "error", text: err.response?.data || "Flight not found" });
      });
  };

  return (
    <div className="page-wrapper">
      <h2 className="page-title">Search by Code</h2>
      <div className="card">
        <form onSubmit={handleSearch} className="search-bar">
          <div className="form-group">
            <label>Flight Code</label>
            <input type="number" value={code} onChange={(e) => setCode(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-primary">Search</button>
        </form>
        {message && <div className={`message message-${message.type}`}>{message.text}</div>}
        <FlightTable flights={flights} />
      </div>
    </div>
  );
}

export default SearchByCode;
