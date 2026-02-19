import { useState } from "react";
import { addCustomer } from "../services/api";

const AddCustomer = () => {
  const [form, setForm] = useState({
    name: "",
    mobNo: "",
    address: "",
    total: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addCustomer(form);
      setMessage("Customer Added Successfully!");
      setForm({ name: "", mobNo: "", address: "", total: "" });
    } catch (error) {
      setMessage("Error adding customer");
    }
  };

  return (
    <div className="flex justify-center mt-10">
      <form onSubmit={handleSubmit} className="bg-white shadow p-8 rounded w-[400px]">
        <h2 className="text-xl font-bold mb-4">Add Customer</h2>

        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="input" required />
        <input name="mobNo" value={form.mobNo} onChange={handleChange} placeholder="Mobile No" className="input" required />
        <input name="address" value={form.address} onChange={handleChange} placeholder="Address" className="input" required />
        <input name="total" value={form.total} onChange={handleChange} placeholder="Total" type="number" className="input" required />

        <button className="btn w-full mt-3">Submit</button>

        {message && <p className="mt-3 text-center">{message}</p>}
      </form>
    </div>
  );
};

export default AddCustomer;
