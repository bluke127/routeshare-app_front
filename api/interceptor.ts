import api from "./api";

api.interceptors.request.use(
  async (config) => {
    console.log("REQUEST");

    console.log(config.url);

    return config;
  },

  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    console.log("SUCCESS");

    return response.data;
  },

  (error) => {
    console.log(error.response);

    return Promise.reject(error);
  }
);

export default api;
