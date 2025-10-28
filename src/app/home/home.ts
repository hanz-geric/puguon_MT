import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { WeatherService } from '../services/weather';
import { CityService } from '../services/city';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <h2>Check City Weather</h2>
    <form (ngSubmit)="getWeather()" #f="ngForm">
      <div class="input-group mb-3">
        <input
          type="text"
          [(ngModel)]="city"
          name="city"
          required
          minlength="2"
          class="form-control"
          placeholder="Enter city name">
        <button class="btn btn-primary" [disabled]="!f.valid">Search</button>
      </div>
    </form>

    <div *ngIf="loading">Loading...</div>
    <div *ngIf="error" class="text-danger">{{ error }}</div>

    <div *ngIf="weather">
      <div class="card p-3 shadow-sm" style="width: 50%; margin: auto;">
        <div class="d-flex align-items-center mb-3">
          <div>
            <h4>{{ weather.location.name }}, {{ weather.location.country }}</h4>
            <p class="mb-0">{{ weather.current.weather_descriptions[0] }}</p>
            <p><strong>Temperature:</strong> {{ weather.current.temperature }} °C</p>
          </div>
        </div>

        <hr>

        

        <button class="btn btn-success mt-2" (click)="saveCity()">Save City</button>
      </div>
    </div>
  `
})
export class Home {
  city = '';
  weather: any = null;
  loading = false;
  error = '';

  constructor(private weatherService: WeatherService, private cityService: CityService) {}

  getWeather() {
    this.error = '';
    this.weather = null;
    this.loading = true;

    this.weatherService.getWeather(this.city.trim()).subscribe({
      next: (data) => {
        this.weather = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'City not found or API error.';
        this.loading = false;
      }
    });
  }

saveCity() {
  if (this.weather) {
    this.cityService.addCity({
      name: this.weather.location.name,
      temp: this.weather.current.temperature,
      description: this.weather.current.weather_descriptions[0],
    });
    alert('City saved!');
  }
}

}
