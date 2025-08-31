export const DepartureSelector = () => {
return (
  <div className="space-y-2">
    <label className="block text-sm font-medium text-foreground" htmlFor="departure-date">
        Select Departure
      </label>
      <input
        type="date"
        id="departure-date"
        name="departure-date"
        className="block w-full rounded-md border border-gray-300 p-2 text-sm"
      />
      <input
        type="time"
        id="departure-time"
        name="departure-time"
        className="block w-full rounded-md border border-gray-300 p-2 text-sm"
      />
  </div>
  );
}