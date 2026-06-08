// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:5000/api",
// });

// // Attach token automatically
// api.interceptors.request.use((config) => {
// //   const token = localStorage.getItem("token");
//  const token="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjMsImVtYWlsIjoicmV2YS5zaW5naEB5b3BtYWlsLmNvbSIsInJvbGUiOiJVU0VSIiwiaWF0IjoxNzc5OTUxODgyLCJleHAiOjE3ODA1NTY2ODJ9.LpxG3Ar-LbiTOi70ZbVNSwboJVOHl9YTSyr4wOFCaUE";

//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }

//   return config;
// });

// // Global error handler (optional but recommended)
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     console.error("API Error:", error.response?.data || error.message);
//     return Promise.reject(error);
//   }
// );

// export default api;


import axios from "axios";

const HARDCODED_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjUsImVtYWlsIjoicGFyYXN5ZHY2QHlvcG1haWwuY29tIiwicm9sZSI6IkFETUlOIiwiaWF0IjoxNzgwNzI4ODE5LCJleHAiOjE3ODEzMzM2MTl9.TEqjCnRcMLFGoXcPcwumMrt9R5egSKaUe87MJ0W-vSs";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Attach token automatically
api.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${HARDCODED_TOKEN}`;
  return config;
});

export default api;