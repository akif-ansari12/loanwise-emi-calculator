
import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
  headers: {
    "Content-Type": "application/json",
  },
});

export const calculateEMI = async (loanData) => {
  const response = await API.post("calculate/", loanData);
  return response.data;
};

export const getEMIHistory = async () => {
  const response = await API.get("history/");
  return response.data;
};
