import { create } from "apisauce";

const apiClient = create({
  baseURL: "http://10.10.178.47:9000/api",
});

export default apiClient;
