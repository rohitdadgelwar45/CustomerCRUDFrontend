import { useState } from "react";
import { searchCustomer } from "../services/api";

const SearchCustomer = () => {
  const [id, setId] = useState("");
  const [customer, setCustomer] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    try {
      const res = await searchCustomer(id);
      setCustomer(res.data);
      setError("");
    } catch {
      setError("Customer not found");
      setCustomer(null);
    }
  };

  return (
    <div className="flex flex-col items-center mt-10">
      <input value={id} onChange={(e) => setId(e.target.value)} placeholder="Enter ID" className="input w-[300px]" />
      <button onClick={handleSearch} className="btn mt-3">Search</button>

      {error && <p className="text-red-500 mt-3">{error}</p>}

      {customer && (
        <div className="bg-white shadow p-6 rounded mt-5 w-[300px]">
          <p>Name: {customer.name}</p>
          <p>Mobile: {customer.mobNo}</p>
          <p>Address: {customer.address}</p>
          <p>Total: {customer.total}</p>
        </div>
      )}
    </div>
  );
};

export default SearchCustomer;
