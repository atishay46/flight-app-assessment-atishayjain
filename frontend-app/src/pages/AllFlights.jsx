import { useState, useEffect } from "react";
import { getAllFlights, deleteFlight } from "../api/flightApi";
import FlightTable from "../components/FlightTable";

function AllFlights() {
  const [flights, setFlights] = useState([]);
  const [message, setMessage] = useState(null);

  const loadFlights = () => {
    getAllFlights()
      .then((res) => setFlights(res.data))
      .catch(() => setMessage({ type: "error", text: "Failed to load flights" }));
  };

  useEffect(() => {
    loadFlights();
  }, []);

  const handleDelete = (code) => {
    deleteFlight(code)
      .then(() => {
        setMessage({ type: "success", text: "Flight deleted successfully!" });
        loadFlights();
      })
      .catch((err) => {
        setMessage({ type: "error", text: err.response?.data || "Failed to delete flight" });
      });
  };

  return (
    <div className="page-wrapper">
      <h2 className="page-title">All Flights</h2>
      {message && <div className={`message message-${message.type}`}>{message.text}</div>}
      <FlightTable flights={flights} onDelete={handleDelete} />
    </div>
  );
}

export default AllFlights;
