import { useMemo, useState } from "react";
import type { Brewery } from "../data/brewery-list";

export function useGrid(data: Brewery[]) {
  // Per page is a constant in this example app
  const perPage = 10;
  const [page, setPage] = useState(0);

  // Sorting function is not configurable
  const sorted = useMemo(() => {
    console.debug("useGrid: Sorting brewery data");
    const sorted = [...data].sort((a, b) => {
      if (a.brewery_type === b.brewery_type) {
        return a.name.localeCompare(b.name);
      } else {
        return a.brewery_type.localeCompare(b.brewery_type);
      }
    });

    return sorted;
  }, [data]);

  const maxPages = Math.ceil(sorted.length / perPage);
  const pageStart = page * perPage;

  const activePage = sorted.slice(pageStart, pageStart + perPage);

  return {
    page,
    setPage,
    maxPages,
    activePage,
  };
}
