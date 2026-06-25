import apiClient from "./index.js";

export const search = async (opts: { data: { query: string } }) => {
  const { data } = await apiClient.get("/search", { params: { q: opts.data.query } });
  return data;
};
