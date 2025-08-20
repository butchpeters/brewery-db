import { useCallback, useMemo, useState } from "react";
import type { Brewery } from "../data/brewery-list";

export function useGrid(data: Brewery[]) {
  // Per page is a constant in this example app
  const perPage = 10;
  const [page, setPage] = useState(0);
  const [selectedType, setSelectedType_] = useState<string | null>(null);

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

  // Calculates the list of brewery types to display in the filter list
  const filterOptions = useMemo(() => {
    console.debug("useGrid: Calculating filter options");
    return Object.keys(
      data.reduce((acc, brewery) => {
        acc[brewery.brewery_type] = true;

        return acc;
      }, {} as Record<string, boolean>)
    );
  }, [data]);

  // Filters the sorted data down to the selected brewery type
  const filteredData = useMemo(() => {
    console.debug("useGrid: Filtering data");
    if (selectedType === null) {
      return sorted;
    }

    return sorted.filter((brewery) => brewery.brewery_type === selectedType);
  }, [sorted, selectedType]);

  // Resets page to "1" whenever we change the selected type
  const setSelectedType = useCallback(
    (selected: string | null) => {
      setPage(0);
      setSelectedType_(selected);
    },
    [setPage, setSelectedType_]
  );

  const maxPages = Math.ceil(filteredData.length / perPage);
  const pageStart = page * perPage;

  const activePage = filteredData.slice(pageStart, pageStart + perPage);

  return {
    page,
    setPage,
    maxPages,
    activePage,
    filterOptions,
    selectedType,
    setSelectedType,
  };
}
