import { useState } from "react";
import { saveFlight } from "../api/flightApi";

function AddFlight() {
  const [flight, setFlight] = useState({ code: "", carrier: "", source: "", destination: "", cost: "" });
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    setFlight({ ...flight, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...flight, code: parseInt(flight.code), cost: parseFloat(flight.cost) };
    saveFlight(payload)
      .then(() => {
        setMessage({ type: "success", text: "Flight added successfully!" });
        setFlight({ code: "", carrier: "", source: "", destination: "", cost: "" });
      })
      .catch((err) => {
        setMessage({ type: "error", text: err.response?.data || "Failed to add flight" });
      });
  };

  return (
    <div className="page-wrapper">
      <h2 className="page-title">Add New Flight</h2>
      <div className="card">
        {message && <div className={`message message-${message.type}`}>{message.text}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Flight Code</label>
              <input type="number" name="code" value={flight.code} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Carrier</label>
              <input type="text" name="carrier" value={flight.carrier} onChange={handleChange} required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Source</label>
              <input type="text" name="source" value={flight.source} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Destination</label>
              <input type="text" name="destination" value={flight.destination} onChange={handleChange} required />
            </div>
          </div>
          <div className="form-group">
            <label>Cost</label>
            <input type="number" name="cost" step="0.01" value={flight.cost} onChange={handleChange} required />
          </div>
          <button type="submit" className="btn btn-primary">Add Flight</button>
        </form>
      </div>
    </div>
  );
}

export default AddFlight;
