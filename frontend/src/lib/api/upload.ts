import apiClient from "./index.js";

export const getSignedUrl = async (opts: { data: { path: string } }) => {
  const { data } = await apiClient.get("/upload/signed-url", { params: { path: opts.data.path } });
  return data;
};
