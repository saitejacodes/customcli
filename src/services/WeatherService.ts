import axios from "axios";
interface WttrCondition {
    temp_C: string;
    temp_F: string;
    FeelsLikeC: string;
    humidity: string;
    windspeedKmph: string;
    weatherDesc: Array<{ value: string }>;
}
interface WttrArea {
    areaName: Array<{ value: string }>;
    region: Array<{ value: string }>;
    country: Array<{ value: string }>;
}
interface WttrResponse {
    current_condition: WttrCondition[];
    nearest_area: WttrArea[];
}
export class WeatherService {
    private baseUrl: string;
    constructor() {
        this.baseUrl = "https://wttr.in";
    }
    async fetchWeather(city: string): Promise<string> {
        const response = await axios.get<WttrResponse>(`${this.baseUrl}/${encodeURIComponent(city)}?format=j1`);
        const data = response.data;
        const current = data.current_condition[0];
        const location = data.nearest_area[0];
        const lines: string[] = [
            `City        : ${location.areaName[0].value}`,
            `Region      : ${location.region[0].value}`,
            `Country     : ${location.country[0].value}`,
            `Temperature : ${current.temp_C}°C / ${current.temp_F}°F`,
            `Feels Like  : ${current.FeelsLikeC}°C`,
            `Humidity    : ${current.humidity}%`,
            `Wind Speed  : ${current.windspeedKmph} km/h`,
            `Condition   : ${current.weatherDesc[0].value}`,
        ];
        return lines.join("\n");
    }
}
