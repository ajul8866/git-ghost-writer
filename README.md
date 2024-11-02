# git-ghost-writer

A CLI tool that automatically generates meaningful commit messages based on staged changes.

## Installation

```bash
npm install
```

## Usage

```bash
node index.js
```

## Features

- Analyzes staged file diffs to understand the context of changes.
- Integrates with a local LLM or a web API to generate human-like commit messages.
- Offers a dry-run mode to preview the generated message before committing.
- Can be easily configured to work as a Git 'prepare-commit-msg' hook for a seamless workflow.
