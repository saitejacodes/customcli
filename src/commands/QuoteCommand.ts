import { Command } from "commander";
import chalk from "chalk";
import { QuoteService } from "../services/QuoteService";
export class QuoteCommand {
    private program: Command;
    private service: QuoteService;
    constructor(program: Command) {
        this.program = program;
        this.service = new QuoteService();
    }
    register(): void {
        this.program
            .command("quote")
            .description("Display a random inspirational quote")
            .action(() => this.execute());
    }
    private async execute(): Promise<void> {
        try {
            console.log(chalk.yellow("Fetching a random quote..."));
            const quote = await this.service.fetchQuote();
            console.log(chalk.cyan("\nQuote of the Moment:"));
            console.log(this.service.formatQuote(quote));
        } catch {
            console.log(chalk.red("Error: Could not fetch a quote. Please try again later."));
        }
    }
}
