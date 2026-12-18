import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface WeatherLocation {
  id: number;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface Measurement {
  id: number;
  date: string;
  celsius: number;
}

type HalResource<T> = Omit<T, 'id'> & { _links: { self: { href: string } } };

interface HalCollection<T> {
  _embedded?: Record<string, HalResource<T>[]>;
}

function withId<T>(resource: HalResource<T>): T {
  const href = resource._links.self.href.replace(/\{.*\}$/, '');
  const { _links, ...data } = resource;
  return { ...data, id: Number(href.substring(href.lastIndexOf('/') + 1)) } as T;
}

@Service()
export class Weather {
  private http = inject(HttpClient);
  private static backendUrl = 'http://localhost:53659/api';

  public getLocations(): Observable<WeatherLocation[]> {
    return this.http
      .get<HalCollection<WeatherLocation>>(`${Weather.backendUrl}/locations`)
      .pipe(map((res) => (res._embedded?.['locations'] ?? [])
        .map((l) => withId<WeatherLocation>(l))));
  }

  public getLocation(id: number): Observable<WeatherLocation> {
    return this.http
      .get<HalResource<WeatherLocation>>(`${Weather.backendUrl}/locations/${id}`)
      .pipe(map((l) => withId<WeatherLocation>(l)));
  }

  public getMeasurements(locationId: number): Observable<Measurement[]> {
    return this.http
      .get<HalCollection<Measurement>>(`${Weather.backendUrl}/locations/${locationId}/measurements`)
      .pipe(map((res) => (res._embedded?.['measurements'] ?? [])
        .map((m) => withId<Measurement>(m))));
  }
}
