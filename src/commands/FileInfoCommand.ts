import { Command } from "commander";
import chalk from "chalk";
import * as fs from "fs";
import * as path from "path";
export class FileInfoCommand {
    private program: Command;
    constructor(program: Command) {
        this.program = program;
    }
    register(): void {
        this.program
            .command("fileinfo <filename>")
            .description("Display detailed information about a file")
            .action((filename: string) => this.execute(filename));
    }
    private execute(filename: string): void {
        const filePath = path.resolve(filename);
        if (!fs.existsSync(filePath)) {
            console.log(chalk.red(`Error: File "${filename}" not found.`));
            return;
        }
        const stats = fs.statSync(filePath);
        const info: string[] = [
            chalk.cyan("File Information:"),
            `Name       : ${path.basename(filePath)}`,
            `Path       : ${filePath}`,
            `Size       : ${stats.size} bytes`,
            `Created    : ${stats.birthtime.toLocaleString()}`,
            `Modified   : ${stats.mtime.toLocaleString()}`,
            `Is File    : ${stats.isFile()}`,
            `Is Dir     : ${stats.isDirectory()}`,
            `Extension  : ${path.extname(filePath) || "None"}`,
        ];
        console.log(info.join("\n"));
    }
}
