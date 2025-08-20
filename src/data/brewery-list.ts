const API_URL =
  import.meta.env.VITE_API_URL ?? "https://api.openbrewerydb.org/v1/breweries";

export type Brewery = {
  id: string;
  name: string;
  brewery_type: string;
  country: string;
  // other data fields omitted for now
};

export async function fetchBreweries(max = 200): Promise<Brewery[]> {
  console.debug(`fetchBreweries: Fetching breweries from ${API_URL}`);

  const response = await fetch(`${API_URL}?per_page=${max}`);

  if (!response.ok) {
    throw new Error(
      `Failed to fetch brewery list: ${response.status} ${response.statusText}`
    );
  }

  return await response.json();
}
