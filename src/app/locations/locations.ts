import { Component, inject } from '@angular/core';
import { Weather as WeatherService, WeatherLocation } from '../weather';
import {RouterLink} from '@angular/router';

@Component({
  imports: [
    RouterLink
  ],
  selector: 'app-locations',
  styleUrl: './locations.scss',
  templateUrl: './locations.html',
})
export class Locations {
  protected weatherService = inject(WeatherService);
  protected locations: WeatherLocation[] = [];

  ngOnInit() {
    this.locations = this.weatherService.getLocations();
  }
}
