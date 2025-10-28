import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private apiKey = '16b042053192724ffef4b2a4a5788567';
  private baseUrl = 'https://api.weatherstack.com/current';

  constructor(private http: HttpClient) {}

  getWeather(city: string) {
    const url = `${this.baseUrl}?access_key=${this.apiKey}&query=${encodeURIComponent(city)}&units=m`;
    return this.http.get<any>(url);
  }
}
