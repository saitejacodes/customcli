import { Command } from "commander";
import chalk from "chalk";
import * as os from "os";
export class SysInfoCommand {
    private program: Command;
    constructor(program: Command) {
        this.program = program;
    }
    register(): void {
        this.program
            .command("sysinfo")
            .description("Display system information")
            .action(() => this.execute());
    }
    private execute(): void {
        const uptimeHours = (os.uptime() / 3600).toFixed(2);
        const totalMemGB = (os.totalmem() / 1073741824).toFixed(2);
        const freeMemGB = (os.freemem() / 1073741824).toFixed(2);
        const info: string[] = [
            chalk.cyan("System Information:"),
            `Platform   : ${os.platform()}`,
            `Arch       : ${os.arch()}`,
            `Hostname   : ${os.hostname()}`,
            `OS Type    : ${os.type()}`,
            `OS Release : ${os.release()}`,
            `CPUs       : ${os.cpus().length} cores`,
            `Total RAM  : ${totalMemGB} GB`,
            `Free RAM   : ${freeMemGB} GB`,
            `Uptime     : ${uptimeHours} hours`,
            `Home Dir   : ${os.homedir()}`,
            `User       : ${os.userInfo().username}`,
        ];
        console.log(info.join("\n"));
    }
}
