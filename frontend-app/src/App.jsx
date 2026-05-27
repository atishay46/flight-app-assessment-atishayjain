import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import AllFlights from "./pages/AllFlights";
import AddFlight from "./pages/AddFlight";
import SearchByCode from "./pages/SearchByCode";
import SearchByCarrier from "./pages/SearchByCarrier";
import SearchByRoute from "./pages/SearchByRoute";
import SearchByPrice from "./pages/SearchByPrice";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/" element={<AllFlights />} />
          <Route path="/add" element={<AddFlight />} />
          <Route path="/search/code" element={<SearchByCode />} />
          <Route path="/search/carrier" element={<SearchByCarrier />} />
          <Route path="/search/route" element={<SearchByRoute />} />
          <Route path="/search/price" element={<SearchByPrice />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
