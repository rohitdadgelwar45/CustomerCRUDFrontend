import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Welcome from "./pages/Welcome";
import AddCustomer from "./pages/AddCustomer";
import ViewCustomers from "./pages/ViewCustomers";
import SearchCustomer from "./pages/SearchCustomer";
import DeleteCustomer from "./pages/DeleteCustomer";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/add" element={<AddCustomer />} />
        <Route path="/view" element={<ViewCustomers />} />
        <Route path="/search" element={<SearchCustomer />} />
        <Route path="/delete" element={<DeleteCustomer />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
