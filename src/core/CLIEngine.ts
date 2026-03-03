import { Command } from "commander";
export interface CommandModule {
    new(program: Command): { register(): void };
}
export class CLIEngine {
    private program: Command;
    constructor() {
        this.program = new Command();
        this.program.name("mycli");
        this.program.version("1.0.0");
        this.program.description("A powerful CLI tool built with Node.js and TypeScript");
    }
    registerCommands(commands: CommandModule[]): void {
        commands.forEach((CommandClass) => {
            const instance = new CommandClass(this.program);
            instance.register();
        });
    }
    run(): void {
        this.program.parse(process.argv);
    }
}
