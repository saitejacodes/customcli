#!/usr/bin/env node
import { CLIEngine } from "./core/CLIEngine";
import { GreetCommand } from "./commands/GreetCommand";
import { FileInfoCommand } from "./commands/FileInfoCommand";
import { GitHubCommand } from "./commands/GitHubCommand";
import { WeatherCommand } from "./commands/WeatherCommand";
import { QuoteCommand } from "./commands/QuoteCommand";
import { CalcCommand } from "./commands/CalcCommand";
import { PasswordCommand } from "./commands/PasswordCommand";
import { SysInfoCommand } from "./commands/SysInfoCommand";
import { WordCountCommand } from "./commands/WordCountCommand";
import { DateTimeCommand } from "./commands/DateTimeCommand";
const engine = new CLIEngine();
engine.registerCommands([
    GreetCommand,
    FileInfoCommand,
    GitHubCommand,
    WeatherCommand,
    QuoteCommand,
    CalcCommand,
    PasswordCommand,
    SysInfoCommand,
    WordCountCommand,
    DateTimeCommand,
]);
engine.run();
