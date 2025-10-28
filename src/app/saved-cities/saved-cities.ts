import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CityService } from '../services/city';



@Component({
  selector: 'app-saved-cities',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Saved Cities</h2>

    <div *ngIf="cities.length === 0" class="alert alert-info">
      No saved cities yet.
    </div>

    <div class="row">
      <div class="col-md-4 mb-3" *ngFor="let city of cities; let i = index">
        <div class="card h-100 shadow-sm p-3 text-center">
          <img
            *ngIf="city.icon"
            [src]="city.icon"
            alt="Weather Icon"
            width="64"
            height="64"
            class="mx-auto mb-2">
          <h5 class="mb-1">{{ city.name }}</h5>
          <p class="mb-0"><strong>{{ city.temp }} °C</strong></p>
          <p class="text-muted small mb-2">{{ city.description }}</p>
          <button class="btn btn-danger btn-sm" (click)="remove(i)">Remove</button>
        </div>
      </div>
    </div>
  `
})
export class SavedCities {
  cities: any[] = [];

  constructor(private cityService: CityService) {}

  ngOnInit() {
    this.cities = this.cityService.getCities();
  }

  remove(index: number) {
    this.cityService.removeCity(index);
    this.cities = this.cityService.getCities();
  }
}