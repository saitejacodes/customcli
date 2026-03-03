import { Command } from "commander";
import chalk from "chalk";
import { WeatherService } from "../services/WeatherService";
export class WeatherCommand {
    private program: Command;
    private service: WeatherService;
    constructor(program: Command) {
        this.program = program;
        this.service = new WeatherService();
    }
    register(): void {
        this.program
            .command("weather <city>")
            .description("Get current weather information for a city")
            .action((city: string) => this.execute(city));
    }
    private async execute(city: string): Promise<void> {
        try {
            console.log(chalk.yellow(`Fetching weather for "${city}"...`));
            const result = await this.service.fetchWeather(city);
            console.log(chalk.cyan("\nWeather Report:"));
            console.log(result);
        } catch {
            console.log(chalk.red(`Error: Could not fetch weather for "${city}". Please check the city name.`));
        }
    }
}
