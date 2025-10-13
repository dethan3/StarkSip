"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { ChipiProvider } from "@chipi-stack/nextjs";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // 1 minute
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <ChipiProvider
        publicKey={process.env.NEXT_PUBLIC_CHIPI_API_KEY!}
        apiUrl="/api/chipi"
      >
        {children}
      </ChipiProvider>
    </QueryClientProvider>
  );
}
