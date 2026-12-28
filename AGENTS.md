---
description: Default workspace guidelines for MERN stack full-stack projects.
---

# Personal Projects Workspace Rules

This directory holds independent full-stack personal projects built with the **MERN stack** (MongoDB, Express, React, Node.js).

## Project Structure

- Place each project in its own subfolder: `<project-name>/`.
- Keep the workspace root clean—avoid placing project source code, `node_modules`, or app configs directly in this root directory.
- Default per-project layout (unless specified otherwise):
  - `<project-name>/client/` — React frontend
  - `<project-name>/server/` — Node.js + Express backend API

## Default Stack

- **MongoDB** (with Mongoose as the default ODM)
- **Express** (REST API backend)
- **React** (with Vite as the default bundler/dev server)
- **Node.js**

## Unspecified Preferences

Before scaffolding a new project, confirm if the user has a preference for:
- Language: TypeScript vs. JavaScript
- Package manager: `npm`, `pnpm`, etc.
- Database: local MongoDB vs. MongoDB Atlas
- Styling/UI library and auth approach

## Conventions

- Store secrets and connection strings in `.env` files, never hardcode them.
- Include a `.env.example` documenting required environment variables and ensure `.env` and `node_modules/` are listed in `.gitignore`.
- Keep each project self-contained with its own dependencies, scripts, and `README.md`.
