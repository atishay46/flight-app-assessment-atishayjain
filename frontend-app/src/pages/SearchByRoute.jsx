import { useState } from "react";
import { getFlightsByRoute } from "../api/flightApi";
import FlightTable from "../components/FlightTable";

function SearchByRoute() {
  const [src, setSrc] = useState("");
  const [dest, setDest] = useState("");
  const [flights, setFlights] = useState([]);
  const [message, setMessage] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    setMessage(null);
    getFlightsByRoute(src, dest)
      .then((res) => {
        setFlights(res.data);
        if (res.data.length === 0) {
          setMessage({ type: "error", text: "No flights found for this route" });
        }
      })
      .catch(() => {
        setFlights([]);
        setMessage({ type: "error", text: "Failed to search flights" });
      });
  };

  return (
    <div className="page-wrapper">
      <h2 className="page-title">Search by Route</h2>
      <div className="card">
        <form onSubmit={handleSearch} className="search-bar">
          <div className="form-group">
            <label>Source</label>
            <input type="text" value={src} onChange={(e) => setSrc(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Destination</label>
            <input type="text" value={dest} onChange={(e) => setDest(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-primary">Search</button>
        </form>
        {message && <div className={`message message-${message.type}`}>{message.text}</div>}
        <FlightTable flights={flights} />
      </div>
    </div>
  );
}

export default SearchByRoute;
