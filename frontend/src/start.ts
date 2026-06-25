import { QueryClient } from "@tanstack/react-query";
import { getRouter } from "./router.js";

const queryClient = new QueryClient();
const router = getRouter(queryClient);

export { queryClient, router };
