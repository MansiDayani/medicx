import axios from "axios";

let env = "http://localhost:5000";

export const axiosCategoryProductInstance = axios.create({
  baseURL: `${env}/api/product`,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export const axiosContactInstance = axios.create({
  baseURL: `${env}/api`,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});
