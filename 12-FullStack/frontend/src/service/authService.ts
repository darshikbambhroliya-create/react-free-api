import { api } from "./api";
import { AuthToken } from "./TokenStore";

interface LoginData {
  email: string;
  password: string;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export const authService = {
  async register(data: RegisterData) {
    const response = await api.post("/auth/register", data);
    const { accessToken, refreshToken, user } = response.data;
    AuthToken.set({ accessToken, refreshToken, user });
    return user;
  },
  async login(data: LoginData) {
    const response = await api.post("/auth/login", data);
    const { accessToken, refreshToken, user } = response.data;
    AuthToken.set({ accessToken, refreshToken, user });
    return user;
  },
  async logout() {
    await api.post("/auth/logout");
    AuthToken.clear();
  },
  async getProfile() {
    const { data } = await api.get("/user/profile");
    return data.user;
  },
};
