import { Component, inject } from '@angular/core';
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
export class Locations {
  protected weatherService = inject(WeatherService);
  protected locations: WeatherLocation[] = [];
  protected displayedColumns = ['id', 'city', 'country'];

  ngOnInit() {
    this.locations = this.weatherService.getLocations();
  }
}
