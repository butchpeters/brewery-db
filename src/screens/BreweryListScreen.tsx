import { useEffect, useRef, useState } from "react";
import { fetchBreweries, type Brewery } from "../data/brewery-list";
import { BreweryGrid } from "../components/BreweryGrid";

type BreweryData = {
  loading: boolean;
  data: Brewery[];
  error: unknown | null;
};

export function BreweryListScreen() {
  const [breweryData, setBreweryData] = useState<BreweryData>({
    loading: true,
    data: [],
    error: null,
  });

  const dataFetched = useRef(false);

  useEffect(() => {
    if (dataFetched.current) {
      return;
    }

    dataFetched.current = true;

    fetchBreweries()
      .then((data) => {
        setBreweryData({ loading: false, data, error: null });
      })
      .catch((error) => {
        setBreweryData({ loading: false, data: [], error });
      });
  }, []);

  if (breweryData.loading) {
    return <h2 className="mt-4 text-2xl text-center">Loading...</h2>;
  }

  if (breweryData.error) {
    return (
      <h2 className="mt-4 text-red-500 text-2xl text-center">
        Error fetching database
      </h2>
    );
  }

  return <BreweryGrid breweries={breweryData.data} />;
}
