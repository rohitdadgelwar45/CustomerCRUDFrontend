import { useNavigate } from "react-router-dom";

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-[80vh]">
      <div className="bg-white shadow-xl rounded-xl p-10 text-center w-[400px]">
        <h1 className="text-2xl font-bold mb-6">Customer Management System</h1>

        <div className="flex flex-col gap-3">
          <button onClick={() => navigate("/add")} className="btn">Add Customer</button>
          <button onClick={() => navigate("/view")} className="btn">View Customers</button>
          <button onClick={() => navigate("/search")} className="btn">Search Customer</button>
          <button onClick={() => navigate("/delete")} className="btn">Delete Customer</button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
