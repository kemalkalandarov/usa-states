import { useQuery } from "@tanstack/react-query";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ItemGroup, Item, ItemContent, ItemTitle } from "@/components/ui/item";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircleIcon } from "lucide-react";
import type { State } from "./types";
import StateItem from "./StateItem";

export default function AllStatesList() {
  const { data, error, isLoading } = useQuery<State[]>({
    queryKey: ["/states"],
  });

  return (
    <Card className="h-full flex flex-col min-h-0 pb-0">
      <CardHeader>
        <CardTitle className="text-xl">All States</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 min-h-0 p-1">
        {error ? (
          <div className="grid place-items-center h-full">
            <Alert
              variant="destructive"
              className="w-fit border-0 ring-0 shadow-none"
            >
              <AlertCircleIcon />
              <AlertTitle>Couldn't retrieve USA states</AlertTitle>
              <AlertDescription>
                {error instanceof Error ? error.message : "Unknown error"}
              </AlertDescription>
            </Alert>
          </div>
        ) : (
          <ScrollArea className="h-full">
            <ItemGroup className="pl-2 pr-3">
              {isLoading
                ? [...Array(5)].map((_, i) => (
                    <Item
                      key={`l-${i}`}
                      size="sm"
                      className="pointer-events-none"
                    >
                      <ItemContent>
                        <ItemTitle>
                          <Skeleton className="h-4 w-32" />
                        </ItemTitle>
                        <ItemContent>
                          <Skeleton className="h-3 w-48" />
                        </ItemContent>
                      </ItemContent>
                    </Item>
                  ))
                : data?.map(state => (
                    <StateItem key={state.id} state={state} />
                  ))}
            </ItemGroup>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}
