import { useEffect, useState } from "react";
import { getCustomers } from "../services/api";

const ViewCustomers = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCustomers()
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="p-8">
      <table className="w-full border shadow">
        <thead className="bg-gray-200">
          <tr>
            <th>ID</th><th>Name</th><th>Mobile</th><th>Address</th><th>Total</th>
          </tr>
        </thead>
        <tbody>
          {data.map((c) => (
            <tr key={c.id} className="text-center border">
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.mobNo}</td>
              <td>{c.address}</td>
              <td>{c.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ViewCustomers;
