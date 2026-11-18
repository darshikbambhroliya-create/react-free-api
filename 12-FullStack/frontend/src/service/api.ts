import axios from "axios";
import { AuthToken } from "./TokenStore";

const BASE_URL = "http://localhost:4000/api";

export const api = axios.create({
  baseURL: BASE_URL,
});

// REQUEST INTERCEPTOR
api.interceptors.request.use((config) => {
  const accessToken = AuthToken.getAccessToken();

  console.log("API Request:", config.url);
  console.log("Access Token:", accessToken);

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

// RESPONSE INTERCEPTOR
api.interceptors.response.use(
  (response) => {
    console.log("API Success:", response.config.url);
    console.log("Response Data:", response.data);

    return response;
  },

  async (error) => {
    const originalRequest = error.config;

    console.log("API Error:", error.response?.status);
    console.log("Error URL:", originalRequest?.url);

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry
    ) {
      console.log("Access Token Expired!");

      originalRequest._retry = true;

      try {
        const refreshToken = AuthToken.getRefreshToken();

        console.log("Old Refresh Token:", refreshToken);

        if (!refreshToken) {
          throw new Error("Refresh token not found");
        }

        console.log("Calling Refresh API...");

        const res = await axios.post(`${BASE_URL}/auth/refresh`, {
          refreshToken,
        });

        console.log("Refresh Response:", res.data);

        const { accessToken, refreshToken: newRefreshToken } = res.data;

        console.log("New Access Token:", accessToken);
        console.log("New Refresh Token:", newRefreshToken);

        AuthToken.set({
          accessToken,
          refreshToken: newRefreshToken,
          user: AuthToken.getUser(),
        });

        console.log("Tokens Saved Successfully");

        originalRequest.headers.Authorization = `Bearer ${accessToken}`;

        console.log("Retrying Original Request:", originalRequest.url);

        return api(originalRequest);
      } catch (refreshError) {
        console.error("Refresh Failed:", refreshError);

        AuthToken.clear();

        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);
