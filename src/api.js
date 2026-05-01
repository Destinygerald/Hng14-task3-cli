import axios from "axios";
import { config } from "./config.js";
import { read, save, clear } from "./storage.js";

export const api = axios.create({
  baseURL: config.API_URL,
  headers: {
    "X-API-Version": "v1",
  },
});

// Attach token automatically
api.interceptors.request.use((req) => {
  const creds = read();
  if (creds?.access_token) {
    req.headers.Authorization = `Bearer ${creds.access_token}`;
  }
  return req;
});

// Auto refresh on 401
api.interceptors.response.use(
  (res) => res,
  async (err) => {
    const creds = read();

    if (err.response?.status === 401 && creds?.refresh_token) {
      const refresh = await axios.post(`${config.API_URL}/auth/refresh`, {
        refresh_token: creds.refresh_token,
      });

      save(refresh.data);

      err.config.headers.Authorization = `Bearer ${refresh.data.access_token}`;

      return axios(err.config);
    }

    throw err;
  },
);
