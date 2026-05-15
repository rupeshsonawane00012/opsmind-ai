import axios from "axios";

const API = axios.create({
  baseURL: "http://3.108.254.198:5000/api"
});

export default API;
