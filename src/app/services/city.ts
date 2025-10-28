import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CityService {
  private cities: any[] = [];

  addCity(city: any) {
    // avoid duplicates by name
    const exists = this.cities.find(c => c.name.toLowerCase() === city.name.toLowerCase());
    if (!exists) {
      this.cities.push(city);
    }
  }

  getCities() {
    return this.cities;
  }

  removeCity(index: number) {
    this.cities.splice(index, 1);
  }
}
