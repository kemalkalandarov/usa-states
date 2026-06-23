import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item";
import type { State } from "./types";
import { useHighlightedStateIds, useSelectedState } from "./statesStore";
import { numberFormatter } from "@/config";
import { StarIcon } from "lucide-react";
import { useSingleDoubleClick } from "@/hooks/useSingleDoubleClick";

interface StateItemProps {
  state: State;
}

export default function StateItem({ state }: StateItemProps) {
  const toggleHighlightStateId = useHighlightedStateIds(
    s => s.toggleHighlightStateId,
  );
  const isHighlighted = useHighlightedStateIds(s =>
    s.highlightedStateIds.has(state.id),
  );
  const selectState = useSelectedState(s => s.selectState);
  const isSelected = useSelectedState(s => s.selectedState === state.state);

  const handleSingleDoubleClick = useSingleDoubleClick(
    () => selectState(state.state),
    () => toggleHighlightStateId(state.id),
  );

  return (
    <Item
      size="sm"
      className={`cursor-pointer select-none transition-colors ${
        isSelected
          ? "bg-background/20"
          : "hover:bg-accent hover:text-accent-foreground"
      }`}
      onClick={handleSingleDoubleClick}
    >
      <ItemContent>
        <ItemTitle className={isSelected ? "font-bold" : ""}>
          {state?.state}
        </ItemTitle>
        <ItemDescription className={isSelected ? "font-semibold" : ""}>
          Counties: {state?.counties}, Population:{" "}
          {numberFormatter.format(state?.population ?? 0)}
        </ItemDescription>
      </ItemContent>
      {isHighlighted && (
        <ItemActions>
          <StarIcon className="size-6 text-primary" />
        </ItemActions>
      )}
    </Item>
  );
}
