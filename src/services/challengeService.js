import api from "./api";

// CREATE CHALLENGE
export const createChallenge = async (payload) => {
  const res = await api.post("/admin/create-challenge", payload);
  return res.data;
};

// (future ready)
export const getChallenges = async () => {
  const res = await api.get("/admin/challenges");
  return res.data;
};