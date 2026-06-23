import type { ReactNode } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useQuery } from "@tanstack/react-query";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircleIcon } from "lucide-react";
import type { StateDetails } from "./types";
import { useSelectedState } from "./statesStore";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { numberFormatter } from "@/config";
import { SingleValue } from "./SingleValue";

function StateDetailsCard({ children }: { children?: ReactNode }) {
  return (
    <Card className="h-full flex flex-col min-h-0 pb-0">
      <CardHeader>
        <CardTitle className="text-xl">State Details</CardTitle>
      </CardHeader>
      {children}
    </Card>
  );
}

export default function StateDetails() {
  const selectedState = useSelectedState(s => s.selectedState);
  const { data, error, isLoading } = useQuery<StateDetails>({
    queryKey: [`/state/${(selectedState ?? "").replace(/\s/g, "+")}`],
    enabled: !!selectedState,
  });

  if (!selectedState) {
    return (
      <StateDetailsCard>
        <CardContent className="grid place-items-center h-full">
          <Alert className="w-fit border-0 ring-0 shadow-none text-center">
            <AlertTitle>State Not Selected</AlertTitle>
            <AlertDescription>
              Click on any state to view its details.
            </AlertDescription>
          </Alert>
        </CardContent>
      </StateDetailsCard>
    );
  }

  if (error) {
    return (
      <StateDetailsCard>
        <CardContent className="grid place-items-center h-full">
          <Alert
            variant="destructive"
            className="w-fit border-0 ring-0 shadow-none"
          >
            <AlertCircleIcon />
            <AlertTitle>Couldn't retrieve {selectedState} details</AlertTitle>
            <AlertDescription>
              {error instanceof Error ? error.message : "Unknown error"}
            </AlertDescription>
          </Alert>
        </CardContent>
      </StateDetailsCard>
    );
  }

  return (
    <StateDetailsCard>
      <CardContent className="flex flex-col flex-1 min-h-0 p-0">
        <p className="text-lg font-medium underline-offset-4 pl-4">
          {selectedState}
        </p>
        <div className="grid grid-cols-[3fr_2fr] gap-4 p-3 box-content h-[108px]">
          <SingleValue
            isLoading={isLoading}
            label="Population"
            value={numberFormatter.format(data?.population ?? 0)}
          />
          <SingleValue
            isLoading={isLoading}
            label="Counties"
            value={data?.counted_counties ?? 0}
          />
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-bold pl-4">County</TableHead>
              <TableHead className="font-bold text-right pr-4">
                Population
              </TableHead>
            </TableRow>
          </TableHeader>
        </Table>
        <ScrollArea className="flex-1 min-h-0">
          <Table>
            <TableBody>
              {isLoading
                ? [...Array(5)].map((_, i) => (
                    <TableRow
                      key={`l-${i}`}
                      className={
                        i % 2 === 0
                          ? "hover:bg-primary/10 bg-primary/10"
                          : "hover:bg-transparent"
                      }
                    >
                      <TableCell>
                        <Skeleton className="h-4 w-full" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-full" />
                      </TableCell>
                    </TableRow>
                  ))
                : data?.counties_list?.map((county, i) => (
                    <TableRow
                      key={county.id}
                      className={
                        i % 2 === 0
                          ? "hover:bg-primary/10 bg-primary/10"
                          : "hover:bg-transparent"
                      }
                    >
                      <TableCell className="font-medium pl-4">
                        {county.county}
                      </TableCell>
                      <TableCell className="text-right pr-4">
                        {numberFormatter.format(county.population ?? 0)}
                      </TableCell>
                    </TableRow>
                  ))}
            </TableBody>
          </Table>
        </ScrollArea>
        <Table>
          <TableFooter>
            <TableRow>
              <TableCell className="font-medium pl-4">
                Total Population
              </TableCell>
              <TableCell className="text-right pr-4">
                {isLoading ? (
                  <Skeleton className="h-4 w-full" />
                ) : (
                  numberFormatter.format(data?.counted_population ?? 0)
                )}
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
        <div className="w-full px-4 py-2 flex justify-center">
          {isLoading ? (
            <Skeleton className="h-4 w-full" />
          ) : data?.counted_population === data?.population ? (
            <span className="text-sm text-green-600">
              Total population matches state population.
            </span>
          ) : (
            <span className="text-sm text-orange-400">
              Total population doesn't match state population.
            </span>
          )}
        </div>
      </CardContent>
    </StateDetailsCard>
  );
}
