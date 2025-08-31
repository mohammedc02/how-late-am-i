const dummyAirports = [
  { code: "JFK", name: "John F. Kennedy International Airport" },
  { code: "LAX", name: "Los Angeles International Airport" },
  { code: "ORD", name: "O'Hare International Airport" },
  { code: "ATL", name: "Hartsfield-Jackson Atlanta International Airport" },
  { code: "DFW", name: "Dallas/Fort Worth International Airport" },
];

export const AirportSelector = () => {
return (
    <form className="max-w-sm">
      <label
        htmlFor="airport"
        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
      >
        Select an airport
      </label>
      <select
        id="airport"
        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
        defaultValue=""
      >
        <option value="" disabled>
          Choose an airport
        </option>
        {dummyAirports.map((airport) => (
          <option key={airport.code} value={airport.code}>
            {airport.name} ({airport.code})
          </option>
        ))}
      </select>
    </form>
  );
}