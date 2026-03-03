# MyCLI - A Versatile Command Line Tool

A fully functional CLI tool built with Node.js and TypeScript that provides a variety of useful commands for daily tasks.

## Features

- **Greeting Command** - Greet users with personalized messages
- **Calculator** - Perform mathematical calculations
- **Word Count** - Count words in text
- **File Information** - Get detailed file metadata
- **Date & Time** - Display current date and time in various formats
- **System Information** - View system details (OS, CPU, RAM)
- **Password Generator** - Generate secure random passwords
- **GitHub Information** - Fetch user profile and repository data from GitHub API
- **Weather Data** - Get weather information for any city
- **Quote of the Day** - Fetch inspirational quotes

## Installation

```bash
npm install
npm run build
npm start -- [command] [options]
```

## Usage

```bash
mycli greet [name]
mycli calc [expression]
mycli wordcount [text]
mycli fileinfo [filepath]
mycli datetime
mycli sysinfo
mycli password [length]
mycli github [username]
mycli weather [city]
mycli quote
```

## Requirements

- Node.js 16+
- npm or yarn

## Dependencies

- **axios** - HTTP client for API requests
- **chalk** - Terminal styling
- **commander** - CLI argument parsing

## Development

```bash
npm run build     # Compile TypeScript
npm start         # Run the CLI
```

## License

ISC
