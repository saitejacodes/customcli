import { Command } from "commander";
import chalk from "chalk";
export class WordCountCommand {
    private program: Command;
    constructor(program: Command) {
        this.program = program;
    }
    register(): void {
        this.program
            .command("wordcount <text>")
            .description("Count words, characters, and sentences in given text")
            .action((text: string) => this.execute(text));
    }
    private execute(text: string): void {
        if (!text || text.trim().length === 0) {
            console.log(chalk.red("Error: Please provide some text to analyze."));
            return;
        }
        const words = text.trim().split(/\s+/).length;
        const characters = text.length;
        const charactersNoSpaces = text.replace(/\s/g, "").length;
        const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
        const info: string[] = [
            chalk.cyan("Text Analysis:"),
            `Words              : ${words}`,
            `Characters         : ${characters}`,
            `Characters (no sp) : ${charactersNoSpaces}`,
            `Sentences          : ${sentences}`,
        ];
        console.log(info.join("\n"));
    }
}
