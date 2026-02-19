import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
});

export const addCustomer = (data) => api.post("/add", data);

export const getCustomers = () => api.get("/display");

export const searchCustomer = (id) => api.post(`/search/${id}`);

export const deleteCustomer = (id) => api.delete(`/delete/${id}`);
