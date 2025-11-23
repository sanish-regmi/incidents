import { useCallback, useEffect, useState } from "react";
import services from "../services/fake-api";
import { icons } from "../icon";
import type { Location, Incident, ResultView } from "../type";

const useGetIncidents = () => {
  const [incidents, setIncidents] = useState<ResultView[]>([]);
  const [status, setStatus] = useState<
    "idle" | "error" | "success" | "loading"
  >("idle");

  const getAllIncidents = useCallback(async () => {
    setStatus("loading");
    const locations = (await services.getLocations()) as Location[];
    const locationMap = locations.reduce((acc, loc) => {
      acc[loc.id] = loc.name;
      return acc;
    }, {} as Record<string, string>);

    const incidents = (await Promise.all(
      locations.map((location) =>
        services.getIncidentsByLocationId(location.id)
      )
    )) as Incident[][];

    const allIncidents = incidents.flat();

    const uniqueIncidentsMap = new Map(
      allIncidents.map((item) => [item.name, item])
    );

    const uniqueIncidents = Array.from(uniqueIncidentsMap.values());

    const finalResult = uniqueIncidents
      .sort((a, b) => a.priority - b.priority)
      .map((y) => ({
        ...y,
        locationName: locationMap[y.locationId],
        iconUrl: icons[y.priority],
      }));

    setIncidents(finalResult);
    setStatus("success");
  }, []);

  useEffect(() => {
    getAllIncidents();
  }, []);

  return { result: incidents, status };
};

export default useGetIncidents;
