import type { InputHTMLAttributes } from "react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Search } from "lucide-react";

type SearchInputProps = {
  className?: string;
} & InputHTMLAttributes<HTMLInputElement>;

export function SearchInput({ className, ...inputProps }: SearchInputProps) {
  return (
    <InputGroup className={className ?? "max-w-xs"}>
      <InputGroupInput
        {...inputProps}
        placeholder={inputProps.placeholder ?? "Search..."}
      />
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
    </InputGroup>
  );
}
