import type { Brewery } from "../data/brewery-list";
import { Pagination } from "./Pagination";
import { useGrid } from "../hooks/useGrid";
import { Filter } from "./Filter";

type BreweryGridProps = {
  breweries: Brewery[];
};

export function BreweryGrid({ breweries }: BreweryGridProps) {
  const {
    page,
    setPage,
    maxPages,
    activePage,
    filterOptions,
    selectedType,
    setSelectedType,
  } = useGrid(breweries);

  return (
    <div className="mt-4">
      <div className="flex justify-between">
        <Filter
          label="Brewery type"
          options={filterOptions}
          selected={selectedType}
          onChange={setSelectedType}
        />
        <Pagination page={page} max={maxPages} onPageChanged={setPage} />
      </div>
      <table className="mt-4 table-auto border border-gray-300 w-full">
        <thead>
          <tr>
            <th className="p-4 bg-gray-400 text-left">Name</th>
            <th className="p-4 bg-gray-400 text-center">Country</th>
            <th className="p-4 bg-gray-400 text-center">Type</th>
          </tr>
        </thead>
        <tbody>
          {activePage.map((brewery) => (
            <tr key={brewery.id} className="even:bg-gray-300">
              <td className="p-2">{brewery.name}</td>
              <td className="p-2 text-center">{brewery.country}</td>
              <td className="p-2 text-center">{brewery.brewery_type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
