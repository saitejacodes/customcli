import { Command } from "commander";
import chalk from "chalk";
export class CalcCommand {
    private program: Command;
    constructor(program: Command) {
        this.program = program;
    }
    register(): void {
        this.program
            .command("calc <expression>")
            .description("Evaluate a mathematical expression")
            .action((expression: string) => this.execute(expression));
    }
    private execute(expression: string): void {
        try {
            const sanitized = expression.replace(/[^0-9+\-*/.() ]/g, "");
            if (sanitized.length === 0) {
                console.log(chalk.red("Error: Invalid expression."));
                return;
            }
            const result = Function(`"use strict"; return (${sanitized})`)();
            if (typeof result !== "number" || isNaN(result)) {
                console.log(chalk.red("Error: Could not evaluate the expression."));
                return;
            }
            console.log(chalk.cyan(`Result: ${expression} = ${result}`));
        } catch {
            console.log(chalk.red("Error: Invalid mathematical expression."));
        }
    }
}
