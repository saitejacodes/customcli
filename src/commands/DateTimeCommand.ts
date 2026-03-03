import { Command } from "commander";
import chalk from "chalk";
export class DateTimeCommand {
    private program: Command;
    constructor(program: Command) {
        this.program = program;
    }
    register(): void {
        this.program
            .command("datetime")
            .description("Display the current date and time with timezone info")
            .action(() => this.execute());
    }
    private execute(): void {
        const now = new Date();
        const info: string[] = [
            chalk.cyan("Current Date & Time:"),
            `Date       : ${now.toLocaleDateString()}`,
            `Time       : ${now.toLocaleTimeString()}`,
            `ISO        : ${now.toISOString()}`,
            `Timestamp  : ${now.getTime()}`,
            `Timezone   : ${Intl.DateTimeFormat().resolvedOptions().timeZone}`,
            `UTC Offset : ${now.getTimezoneOffset() / -60} hours`,
            `Day        : ${now.toLocaleDateString("en-US", { weekday: "long" })}`,
        ];
        console.log(info.join("\n"));
    }
}
