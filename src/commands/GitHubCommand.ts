import { Command } from "commander";
import chalk from "chalk";
import { GitHubService } from "../services/GitHubService";
export class GitHubCommand {
    private program: Command;
    private service: GitHubService;
    constructor(program: Command) {
        this.program = program;
        this.service = new GitHubService();
    }
    register(): void {
        this.program
            .command("github <username>")
            .description("Fetch GitHub user profile information")
            .action((username: string) => this.execute(username));
    }
    private async execute(username: string): Promise<void> {
        try {
            console.log(chalk.yellow(`Fetching GitHub profile for "${username}"...`));
            const user = await this.service.fetchUser(username);
            console.log(chalk.cyan("\nGitHub User Profile:"));
            console.log(this.service.formatUser(user));
        } catch {
            console.log(chalk.red(`Error: Could not fetch GitHub user "${username}". Please check the username.`));
        }
    }
}
