/** A piece of a route, as on the map, beside the name of who went there. */
export const RouteLine = ({ color }: { color: string }) => (
  <span
    className="route-line"
    style={{ backgroundColor: color }}
    aria-hidden="true"
  />
)
