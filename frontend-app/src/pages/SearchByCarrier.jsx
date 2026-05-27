import { useState } from "react";
import { getFlightsByCarrier } from "../api/flightApi";
import FlightTable from "../components/FlightTable";

function SearchByCarrier() {
  const [carrier, setCarrier] = useState("");
  const [flights, setFlights] = useState([]);
  const [message, setMessage] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    setMessage(null);
    getFlightsByCarrier(carrier)
      .then((res) => {
        setFlights(res.data);
        if (res.data.length === 0) {
          setMessage({ type: "error", text: "No flights found for carrier: " + carrier });
        }
      })
      .catch(() => {
        setFlights([]);
        setMessage({ type: "error", text: "Failed to search flights" });
      });
  };

  return (
    <div className="page-wrapper">
      <h2 className="page-title">Search by Carrier</h2>
      <div className="card">
        <form onSubmit={handleSearch} className="search-bar">
          <div className="form-group">
            <label>Carrier Name</label>
            <input type="text" value={carrier} onChange={(e) => setCarrier(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-primary">Search</button>
        </form>
        {message && <div className={`message message-${message.type}`}>{message.text}</div>}
        <FlightTable flights={flights} />
      </div>
    </div>
  );
}

export default SearchByCarrier;
