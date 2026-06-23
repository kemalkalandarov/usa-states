import { useDeferredValue, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ItemGroup } from "@/components/ui/item";
import { SearchInput } from "./SearchInput";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import type { State } from "./types";
import StateItem from "./StateItem";
import { useHighlightedStateIds } from "./statesStore";

export default function HighlightedStatesList() {
  const { data } = useQuery<State[]>({
    queryKey: ["/states"],
  });

  const highlightedStateIds = useHighlightedStateIds(
    s => s.highlightedStateIds,
  );

  const highlightedStates = useMemo(
    () => data?.filter(s => highlightedStateIds.has(s.id)) ?? [],
    [data, highlightedStateIds],
  );

  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);

  const visibleStates = useMemo(() => {
    if (!deferredSearch) return highlightedStates;

    const lowerDeferredSearch = deferredSearch.toLowerCase();
    return highlightedStates.filter(s =>
      s.state.toLowerCase().includes(lowerDeferredSearch),
    );
  }, [highlightedStates, deferredSearch]);

  return (
    <Card className="h-full flex flex-col min-h-0 pb-0">
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="whitespace-nowrap mr-4 text-xl">
          Highlighted States
        </CardTitle>
        <SearchInput value={search} onChange={e => setSearch(e.target.value)} />
      </CardHeader>
      <CardContent className="flex-1 min-h-0 p-1">
        {!visibleStates.length ? (
          <div className="grid place-items-center h-full">
            <Alert className="w-fit border-0 ring-0 shadow-none text-center">
              <AlertTitle>
                {!highlightedStates.length
                  ? `No States Highlighted`
                  : `Highlighted States Not Found`}
              </AlertTitle>
              <AlertDescription>
                {!highlightedStates.length
                  ? `Double click the states in the above list to highlight them.`
                  : `None of the highlighted states matches '${search}' search criteria.`}
              </AlertDescription>
            </Alert>
          </div>
        ) : (
          <ScrollArea className="h-full">
            <ItemGroup className="pl-2 pr-3">
              {visibleStates.map(state => (
                <StateItem key={state.id} {...{ state }} />
              ))}
            </ItemGroup>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}
