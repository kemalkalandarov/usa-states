export const numberFormatter = new Intl.NumberFormat(
  import.meta.env.VITE_NUMBER_FORMAT || "en-US",
);
