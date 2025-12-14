import { create } from "apisauce";

const apiClient = create({
  baseURL: "http://10.11.162.177:9000/api",
});

export default apiClient;
