# Iroko

A lightweight CLI client for interacting with the Iroko AI IVRS (Interactive Voice Response System) API. Sends HMAC-SHA256 signed requests to the Iroko AI API on behalf of a Viamo subscriber phone number and prints the AI's responses interactively.

## Setup

### 1. Configure environment variables

Copy the template and fill in your values:

```bash
cp .env.template .env
```

Edit `.env`:

```env
NODE_ENV=development          # or "production"
SECRET_DEV=your_dev_secret    # HMAC secret for development
SECRET_PROD=your_prod_secret  # HMAC secret for production
SUBSCRIBER_PHONE=+15558001234 # Phone number to use as the subscriber identity
```

The active secret is selected automatically based on `NODE_ENV`.

### 2. Install dependencies

Requires [Bun](https://bun.sh). Install it if you haven't already:

```bash
curl -fsSL https://bun.sh/install | bash
```

Then install dependencies:

```bash
bun install
```

## Running

### From source

```bash
bun run start
```

### From a pre-built binary

Standalone binaries for all major platforms are included in `build/`:

| Platform      | Binary                          |
|---------------|---------------------------------|
| Linux x64     | `./build/iroko-linux-x64`       |
| Linux ARM64   | `./build/iroko-linux-arm64`     |
| macOS x64     | `./build/iroko-darwin-x64`      |
| macOS ARM64   | `./build/iroko-darwin-arm64`    |
| Windows x64   | `build\iroko-windows-x64.exe`   |
| Windows ARM64 | `build\iroko-windows-arm64.exe` |

The binaries are self-contained and do not require Node.js installed. They still read `.env` from the working directory, so run them from the project root.

Example (Linux):

```bash
./build/iroko-linux-x64
```

## Building

Requires [Bun](https://bun.sh). To rebuild the binaries for all platforms:

```bash
npm run build
```
