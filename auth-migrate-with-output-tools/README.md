# Amp SDK Demo - Migrate authentication

This demo showcases the Amp SDK with TypeScript, featuring an automated migration script that converts JWT authentication to PASETO across a codebase.

## What This Demo Does

The `execute-migration.ts` script demonstrates how to use the Amp SDK to:

1. **Analyze** - Find all files using authentication in the `src/` directory and format the results as a file tree using a custom `format_file_tree` tool from the toolbox
2. **Migrate** - Automatically replace JWT implementation with PASETO across all identified files

This is a practical example of using Amp's agent capabilities with custom tools to perform complex, multi-file code transformations.

## Running the Migration Script

Install dependencies:
```bash
pnpm install
```

Run the migration:
```bash
pnpm tsx execute-migration.ts
```

The script will:
- Use the custom `format_file_tree` tool from the toolbox
- Scan all files in `src/` for authentication code
- Display a formatted file tree of affected files
- Perform JWT → PASETO migration across all identified files

## Project Structure

```
auth-migrate-with-output-tools/
├── execute-migration.ts      # Main migration script using Amp SDK
├── toolbox/
│   └── format_file_tree.ts   # Custom Amp tool for formatting file trees
├── src/                      # Sample app with JWT auth (to be migrated)
│   ├── services/
│   │   └── authService.ts
│   ├── routes/
│   │   └── auth.ts
│   └── index.ts
├── .env.example              # Environment configuration template
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
└── settings.json             # Additional settings
```

