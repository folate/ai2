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
  protected measurements = signal<Measurement[]>([]);
  protected displayedColumns = ['date', 'celsius'];

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));
      this.location.set(this.weatherService.getLocation(id));
      this.measurements.set(this.weatherService.getMeasurements(id));
    });
  }
}
