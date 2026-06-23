import { QueryClient } from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: async ({ queryKey }) => {
        const BASE_URL =
          import.meta.env.VITE_API_URL || "http://localhost:3100";
        const response = await fetch(`${BASE_URL}${queryKey[0]}`);
        const data = await response.json().catch(() => null);

        if (!response.ok) {
          throw new Error(data?.message || `HTTP error ${response.status}`);
        }

        return data;
      },
      staleTime: 1000 * 60 * 60 * 24, // 24 hours
      gcTime: 1000 * 60 * 60 * 24 * 7, // 7 days
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      refetchOnReconnect: false,
      retry: 1,
      retryDelay: 1000,
      refetchInterval: false,
    },
  },
});

export default queryClient;
