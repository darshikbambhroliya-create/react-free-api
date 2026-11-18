const ACCESS_TOKEN = "accessToken";
const REFRESH_TOKEN = "refreshToken";
const USER_KEY = "user";

interface userData {
  user: string;
  accessToken: string;
  refreshToken: string;
}

export const AuthToken = {
  getAccessToken: () => {
    return localStorage.getItem(ACCESS_TOKEN);
  },
  getRefreshToken: () => {
    return localStorage.getItem(REFRESH_TOKEN);
  },
  getUser: () => {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  },
  set: ({ accessToken, refreshToken, user }: userData) => {
    localStorage.setItem(ACCESS_TOKEN, accessToken);
    localStorage.setItem(REFRESH_TOKEN, refreshToken);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },
  clear: () => {
    localStorage.removeItem(ACCESS_TOKEN);
    localStorage.removeItem(REFRESH_TOKEN);
    localStorage.removeItem(USER_KEY);
  },
};
