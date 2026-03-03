import { Command } from "commander";
import chalk from "chalk";
export class GreetCommand {
    private program: Command;
    constructor(program: Command) {
        this.program = program;
    }
    register(): void {
        this.program
            .command("greet <name>")
            .description("Greet a user by name")
            .action((name: string) => this.execute(name));
    }
    private execute(name: string): void {
        console.log(chalk.green(`Hello, ${name}! Welcome to MyCLI.`));
    }
}
