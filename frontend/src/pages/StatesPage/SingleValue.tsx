import { Skeleton } from "@/components/ui/skeleton";

interface SingleValueProps {
  value: string | number;
  label: string;
  isLoading?: boolean;
}

export function SingleValue({ value, label, isLoading }: SingleValueProps) {
  if (isLoading) {
    return <Skeleton className="rounded-md h-full" />;
  }

  return (
    <div className="bg-muted/80 rounded-md p-4 text-center h-full">
      <div className="text-sm text-muted-foreground mb-1">{label}</div>
      <div className="text-2xl font-semibold">{value}</div>
    </div>
  );
}
