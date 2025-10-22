export const requestHandler = (request) => {
  const userData = localStorage.getItem("UserAuthData");
  const parsedData = JSON.parse(userData || "{}");
  const token = parsedData?.access_token;

  if (token) {
    request.headers.set("Authorization", `Bearer ${token}`);
    // Optional: Ensure content type is always set
    if (!request.headers.has("Content-Type")) {
      request.headers.set("Content-Type", "application/json");
    }
  }

  return request;
};

export const successHandler = (response) => {
  return {
    ...response,
    data: response.data,
  };
};

// ✅ Error Response Interceptor
export const errorHandler = (error) => {
  const status = error.response?.status;
  const data = error.response?.data;

  if (
    status === 401 ||
    data?.message === "Unauthorized Access to an operation"
  ) {
    // Example: clear auth storage or redirect to login
    // store.dispatch(clearAuthStorage());
    console.warn("Unauthorized, logging out...");
  }

  return Promise.reject(error);
};
