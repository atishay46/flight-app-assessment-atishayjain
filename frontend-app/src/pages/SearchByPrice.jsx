import { useState } from "react";
import { getFlightsByPriceRange } from "../api/flightApi";
import FlightTable from "../components/FlightTable";

function SearchByPrice() {
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [flights, setFlights] = useState([]);
  const [message, setMessage] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    setMessage(null);
    getFlightsByPriceRange(min, max)
      .then((res) => {
        setFlights(res.data);
        if (res.data.length === 0) {
          setMessage({ type: "error", text: "No flights found in this price range" });
        }
      })
      .catch(() => {
        setFlights([]);
        setMessage({ type: "error", text: "Failed to search flights" });
      });
  };

  return (
    <div className="page-wrapper">
      <h2 className="page-title">Search by Price Range</h2>
      <div className="card">
        <form onSubmit={handleSearch} className="search-bar">
          <div className="form-group">
            <label>Min Cost</label>
            <input type="number" step="0.01" value={min} onChange={(e) => setMin(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Max Cost</label>
            <input type="number" step="0.01" value={max} onChange={(e) => setMax(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-primary">Search</button>
        </form>
        {message && <div className={`message message-${message.type}`}>{message.text}</div>}
        <FlightTable flights={flights} />
      </div>
    </div>
  );
}

export default SearchByPrice;
