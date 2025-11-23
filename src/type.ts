export interface Location {
  name: string;
  id: string;
}

export interface Incident {
  name: string;
  id: number;
  priority: number;
  datetime: string;
  locationId: string;
}

export interface ResultView extends Incident {
  iconUrl: string;
  locationName: string;
}
