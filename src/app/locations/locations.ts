import { Component, inject, OnInit, signal } from '@angular/core';
import { Weather as WeatherService, WeatherLocation } from '../weather';
import {RouterLink} from '@angular/router';
import {MatTableModule} from '@angular/material/table';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  imports: [
    RouterLink,
    MatTableModule,
    MatListModule,
    MatIconModule,
    MatCardModule,
    MatButtonModule,
  ],
  selector: 'app-locations',
  styleUrl: './locations.scss',
  templateUrl: './locations.html',
})
export class Locations implements OnInit {
  protected weatherService = inject(WeatherService);
  protected locations = signal<WeatherLocation[]>([]);
  protected error = signal<string | null>(null);
  protected displayedColumns = ['id', 'city', 'country'];

  ngOnInit() {
    this.weatherService.getLocations().subscribe({
      next: (locations) => this.locations.set(locations),
      error: (err) => this.error.set(`Nie udało się pobrać lokalizacji (HTTP ${err.status})`),
    });
  }
}
