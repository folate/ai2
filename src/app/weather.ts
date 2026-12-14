import { Service } from '@angular/core';

export interface WeatherLocation {
  id: number;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface Measurement {
  id: number;
  locationId: number;
  date: string;
  celsius: number;
}

@Service()
export class Weather {
  private locations: WeatherLocation[] = [
    { id: 1, city: 'Szczecin', country: 'PL', latitude: 53.4285, longitude: 14.5528 },
    { id: 2, city: 'Warszawa', country: 'PL', latitude: 52.2297, longitude: 21.0122 },
  ];

  private measurements: Measurement[] = [
    { id: 1, locationId: 1, date: '2026-12-08', celsius: 3.5 },
    { id: 2, locationId: 1, date: '2026-12-09', celsius: 1.2 },
    { id: 3, locationId: 2, date: '2026-12-09', celsius: -1.5 },
    { id: 4, locationId: 2, date: '2026-12-10', celsius: -3.2 },
  ];

  public getLocations(): WeatherLocation[] {
    return this.locations;
  }

  public getLocation(id: number): WeatherLocation | undefined {
    return this.locations.find((l) => l.id === id);
  }

  public getMeasurements(locationId: number): Measurement[] {
    return this.measurements.filter((m) => m.locationId === locationId);
  }
}
