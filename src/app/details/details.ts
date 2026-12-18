import { Component, inject, OnInit, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Measurement, Weather as WeatherService, WeatherLocation } from '../weather';
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import {MatTableModule} from '@angular/material/table';

@Component({
  imports: [RouterLink, DatePipe, DecimalPipe, MatCardModule, MatButtonModule, MatTableModule],
  selector: 'app-details',
  styleUrl: './details.scss',
  templateUrl: './details.html',
})
export class Details implements OnInit {
  private route = inject(ActivatedRoute);
  private weatherService = inject(WeatherService);

  protected location = signal<WeatherLocation | undefined>(undefined);
  protected error = signal<string | null>(null);
  protected measurements = signal<Measurement[]>([]);
  protected displayedColumns = ['date', 'celsius'];

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));
      this.location.set(undefined);
      this.measurements.set([]);
      this.error.set(null);

      this.weatherService.getLocation(id).subscribe({
        next: (location) => this.location.set(location),
        error: (err) =>
          this.error.set(
            err.status === 404
              ? 'nie znaleziono lokalizacji o podanym id'
              : `Błąd serwera (HTTP ${err.status})`,
          ),
      });
      this.weatherService.getMeasurements(id).subscribe({
        next: (measurements) => this.measurements.set(measurements),
      });
    });
  }
}
