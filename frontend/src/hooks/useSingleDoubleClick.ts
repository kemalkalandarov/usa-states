import { useRef } from "react";
import type { MouseEvent } from "react";

export const useSingleDoubleClick = <E extends HTMLElement = HTMLElement>(
  onSingleClick: (e: MouseEvent<E>) => void,
  onDoubleClick: (e: MouseEvent<E>) => void,
  delay: number = 200,
) => {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  return (e: MouseEvent<E>) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    if (e.detail === 2) {
      onDoubleClick(e);
      return;
    }

    timeoutRef.current = setTimeout(() => {
      onSingleClick(e);
      timeoutRef.current = null;
    }, delay);
  };
};
