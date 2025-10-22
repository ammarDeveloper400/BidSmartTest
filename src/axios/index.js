import axios from "axios";
import {
  errorHandler,
  requestHandler,
  successHandler,
} from "./requestModifications";
import { API_BASE_URL, API_BASE_URL_VALUE_CORE } from "../constant";

const httpRequest = (config = {}) => {
  const instance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      "Content-Type": config.headers?.contentType || "application/json",
    },
  });

  instance.interceptors.request.use(requestHandler);
  instance.interceptors.response.use(successHandler, errorHandler);

  return instance;
};

const httpRequestValueCore = (config = {}) => {
  const instance = axios.create({
    baseURL: API_BASE_URL_VALUE_CORE,
    headers: {
      "Content-Type": config.headers?.contentType || "application/json",
    },
  });

  instance.interceptors.request.use(requestHandler);
  instance.interceptors.response.use(successHandler, errorHandler);

  return instance;
};

export default httpRequest();
export const valueCoreApi = httpRequestValueCore();


// // axios/index.js (optional cleanup)
// import axios from "axios";
// import { API_BASE_URL, API_BASE_URL_VALUE_CORE } from "../constant";

// // --- handlers (or import them) ---
// const requestHandler = (request) => {
//   const userData = localStorage.getItem("UserAuthData");
//   const parsed = JSON.parse(userData || "{}");
//   const token = parsed?.access_token;
//   if (token) {
//     request.headers.set("Authorization", `Bearer ${token}`);
//     if (!request.headers.has("Content-Type")) {
//       request.headers.set("Content-Type", "application/json");
//     }
//   }
//   return request;
// };

// const successHandler = (response) => ({ ...response, data: response.data });

// const errorHandler = (error) => {
//   const status = error.response?.status;
//   const data = error.response?.data;
//   if (status === 401 || data?.message === "Unauthorized Access to an operation") {
//     console.warn("Unauthorized, logging out...");
//   }
//   return Promise.reject(error);
// };

// // --- instances ---
// const core = axios.create({ baseURL: API_BASE_URL });
// core.interceptors.request.use(requestHandler);
// core.interceptors.response.use(successHandler, errorHandler);

// const valueCore = axios.create({ baseURL: API_BASE_URL_VALUE_CORE });
// valueCore.interceptors.request.use(requestHandler);
// valueCore.interceptors.response.use(successHandler, errorHandler);

// export default core;
// export const valueCoreApi = valueCore;
