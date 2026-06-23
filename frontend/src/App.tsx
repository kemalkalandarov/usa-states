import { QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { StatesPage } from "@/pages";
import queryClient from "./query";

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <StatesPage />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
