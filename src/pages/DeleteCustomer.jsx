import { useState } from "react";
import { deleteCustomer } from "../services/api";

const DeleteCustomer = () => {
  const [id, setId] = useState("");
  const [message, setMessage] = useState("");

  const handleDelete = async () => {
    try {
      await deleteCustomer(id);
      setMessage("Customer Deleted Successfully");
    } catch {
      setMessage("Customer not found");
    }
  };

  return (
    <div className="flex flex-col items-center mt-10">
      <input value={id} onChange={(e) => setId(e.target.value)} placeholder="Enter ID" className="input w-[300px]" />
      <button onClick={handleDelete} className="btn mt-3">Delete</button>
      {message && <p className="mt-3">{message}</p>}
    </div>
  );
};

export default DeleteCustomer;
