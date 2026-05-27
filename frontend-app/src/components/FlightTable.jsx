

function FlightTable({ flights, onDelete }) {
  if (!flights || flights.length === 0) {
    return (
      <div className="empty-state">
        <p>No flights found</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Code</th>
            <th>Carrier</th>
            <th>Source</th>
            <th>Destination</th>
            <th>Cost (₹)</th>
            {onDelete && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {flights.map((f) => (
            <tr key={f.code}>
              <td>{f.code}</td>
              <td>{f.carrier}</td>
              <td>{f.source}</td>
              <td>{f.destination}</td>
              <td>{f.cost.toLocaleString()}</td>
              {onDelete && (
                <td>
                  <button className="btn btn-danger btn-sm" onClick={() => onDelete(f.code)}>
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default FlightTable;
