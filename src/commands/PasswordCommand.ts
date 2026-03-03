import { Command } from "commander";
import chalk from "chalk";
export class PasswordCommand {
    private program: Command;
    constructor(program: Command) {
        this.program = program;
    }
    register(): void {
        this.program
            .command("password <length>")
            .description("Generate a random password of specified length")
            .action((length: string) => this.execute(length));
    }
    private execute(length: string): void {
        const len = parseInt(length, 10);
        if (isNaN(len) || len < 4 || len > 128) {
            console.log(chalk.red("Error: Length must be a number between 4 and 128."));
            return;
        }
        const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=";
        let password = "";
        for (let i = 0; i < len; i++) {
            const randomIndex = Math.floor(Math.random() * charset.length);
            password += charset[randomIndex];
        }
        console.log(chalk.cyan("Generated Password:"));
        console.log(chalk.green(password));
    }
}
