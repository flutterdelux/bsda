import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = process.cwd();
const BUNDLE_DIR = path.join(ROOT_DIR, 'agent-bundle');
const ARCH_TARGET_DIR = path.join(BUNDLE_DIR, '.bsda', 'architecture');

// Disesuaikan dengan folder yang ada di struktur repo bsda
const SOURCE_DIRS = ['architecture', 'conventions', 'guides'];
const ROOT_FILES = ['getting-started.md'];

function copyMarkdownFiles(srcDir, destDir, baseRelative = '') {
  if (!fs.existsSync(srcDir)) return [];

  fs.mkdirSync(destDir, { recursive: true });
  const entries = fs.readdirSync(srcDir, { withFileTypes: true });
  let collected = [];

  for (const entry of entries) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    const relPath = baseRelative ? `${baseRelative}/${entry.name}` : entry.name;

    if (entry.isDirectory()) {
      collected = collected.concat(copyMarkdownFiles(srcPath, destPath, relPath));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      let content = fs.readFileSync(srcPath, 'utf8');
      // Menghapus VitePress frontmatter (--- ... ---)
      content = content.replace(/^---[\s\S]*?---\n+/, '');
      fs.writeFileSync(destPath, content.trim() + '\n', 'utf8');
      collected.push(relPath);
    }
  }

  return collected;
}

function build() {
  if (fs.existsSync(BUNDLE_DIR)) {
    fs.rmSync(BUNDLE_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(ARCH_TARGET_DIR, { recursive: true });

  const indexedPaths = [];

  for (const fileName of ROOT_FILES) {
    const srcFile = path.join(ROOT_DIR, fileName);
    if (fs.existsSync(srcFile)) {
      let content = fs.readFileSync(srcFile, 'utf8');
      content = content.replace(/^---[\s\S]*?---\n+/, '');
      fs.writeFileSync(path.join(ARCH_TARGET_DIR, fileName), content.trim() + '\n', 'utf8');
      indexedPaths.push(fileName);
    }
  }

  for (const dir of SOURCE_DIRS) {
    const src = path.join(ROOT_DIR, dir);
    const dest = path.join(ARCH_TARGET_DIR, dir);
    const files = copyMarkdownFiles(src, dest, dir);
    indexedPaths.push(...files);
  }

  const indexContent = `# BSDA Architecture Index

This directory contains the official **Backend Slice Driven Architecture (BSDA)** specifications.

## Start Here
- \`getting-started.md\` — Core principles, goals, and recommended reading order.

## All Reference Documents
${indexedPaths.map((p) => `- \`${p}\``).join('\n')}
`;
  fs.writeFileSync(path.join(ARCH_TARGET_DIR, 'README.md'), indexContent, 'utf8');

  const agentsMdContent = `# BSDA Workspace Instructions for AI Agents

This workspace follows **Backend Slice Driven Architecture (BSDA)** and uses **\`bsda_cli\`** for scaffolding, database management, and automation.

## Critical Guardrails (Always Enforce)
1. **Strict \`snake_case\`:** All versions, features, models, sequences, properties, tables, migrations, folders, and Dart files must use lowercase \`snake_case\`.
2. **Strict Layer Isolation:**
   - \`handler\` handles HTTP routing, request parsing, and response formatting; it must only call \`service\` (never \`repository\` directly).
   - \`service\` contains business logic and orchestrates data; it calls \`repository\` and other domain services.
   - \`repository\` handles database queries (using parameterized queries) and data mapping; it must not contain HTTP or business logic.
3. **CLI-First Generation:** Prefer \`bsda_cli\` commands (\`bsda gen\`, \`bsda rm\`, \`bsda run\`, \`bsda migrate\`, \`bsda seed\`, \`bsda drb\`, \`bsda fix-import\`, \`bsda hurl\`) over manually creating boilerplate files.

## Architecture Specifications
Start by reading \`.bsda/architecture/getting-started.md\` for the core principles and recommended reading order, then explore the detailed specifications inside \`.bsda/architecture/\` (see \`.bsda/architecture/README.md\` for the full index):
- \`.bsda/architecture/getting-started.md\` — Core principles, setup, and recommended reading order.
- \`.bsda/architecture/architecture/\` — Overview, foundations, principles, structure, dependency rules, sequence pattern, and layer responsibilities (\`handler\`, \`service\`, \`repository\`, \`shared\`).
- \`.bsda/architecture/conventions/\` — Coding standards and naming/file organization conventions.
- \`.bsda/architecture/guides/\` — Development workflow, database migrations & seeds, and API testing strategy (Hurl & Dart tests).

## CLI Tooling Reference (\`bsda_cli\`)
If \`.bsda/cli/\` is present in this workspace, read \`.bsda/cli/README.md\` before running any \`bsda\` command:
- \`.bsda/cli/getting-started.md\` — End-to-end backend workspace & feature scaffolding workflows.
- \`.bsda/cli/commands/\` — Exact flags, options, and examples for \`create\`, \`gen\`, \`rm\`, \`run\`, \`drb\`, \`fix-import\`, \`migrate\`, \`seed\`, \`serve\`, \`hurl\`, and \`doctor\`.
- If \`.bsda/cli/\` is not installed, run \`bsda <command> --help\` to verify exact command options before execution.
`;

  fs.writeFileSync(path.join(BUNDLE_DIR, 'AGENTS.md'), agentsMdContent, 'utf8');

  console.log(`✅ BSDA agent bundle built successfully (${indexedPaths.length} markdown files).`);
}

build();
