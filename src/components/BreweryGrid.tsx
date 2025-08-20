import type { Brewery } from "../data/brewery-list";

type BreweryGridProps = {
  breweries: Brewery[];
};

export function BreweryGrid({ breweries }: BreweryGridProps) {
  return (
    <table className="mt-4 table-auto border border-gray-300 w-full">
      <thead>
        <tr>
          <th className="p-4 bg-gray-400 text-left">Name</th>
          <th className="p-4 bg-gray-400 text-center">Country</th>
          <th className="p-4 bg-gray-400 text-center">Type</th>
        </tr>
      </thead>
      <tbody>
        {breweries.map((brewery) => (
          <tr key={brewery.id} className="even:bg-gray-300">
            <td className="p-2">{brewery.name}</td>
            <td className="p-2 text-center">{brewery.country}</td>
            <td className="p-2 text-center">{brewery.brewery_type}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
