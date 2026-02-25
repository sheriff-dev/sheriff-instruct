# Agents.md Convention Registry — v1 Specification

## Purpose

This repository defines a **machine-readable, community-maintained registry of coding conventions** that can be composed into an `AGENTS.md` file via an external UI.

The repository is **data-only**.  
It contains no UI, no execution logic, and no agent code.

---

## Core Concepts

- A **convention** represents a single decision point (e.g. “How should React components be named?”).
- Each convention exposes **multiple mutually exclusive options**.
- Selecting one option produces **verbatim text** to be inserted into an `AGENTS.md` file.
- The UI is responsible for selection and composition.
- This repo is responsible only for **defining conventions and their outputs**.

---

## Repository Structure

The repository root MUST contain one directory per technology or stack.

react/
php/
nextjs/
typescript/

Each directory contains one or more **convention definition files**.

Rules:
- One file = one convention = one UI choice
- No nesting beyond one directory level (v1 constraint)
- File names MUST be kebab-case

Example:

react/
  component-filenames.json
  component-definition.json
php/
  class-naming.json

---

## Convention File Format

Each convention file MUST be valid JSON and conform to the structure below.

### Top-level fields

Field | Required | Type | Description
---- | ---- | ---- | ----
id | yes | string | Unique identifier within the stack
label | yes | string | Human-readable label for UI
category | no | string | Optional grouping hint (e.g. components, naming)
options | yes | array | Mutually exclusive selectable options

---

### Option object

Each option represents a single selectable choice.

Field | Required | Type | Description
---- | ---- | ---- | ----
id | yes | string | Unique within the file
label | yes | string | UI display name
value | yes | string | Multiline Markdown text emitted into AGENTS.md

Rules:
- value MUST be emitted verbatim
- Markdown and code fences are allowed
- No string templating or variables
- No interpretation by the UI or compiler

---

## JSON String Rules

- Multiline strings are allowed and encouraged
- Literal newlines MUST be used (not \n)
- Backticks are NOT allowed (JSON restriction)

Valid example:

"value": "React component files MUST be named using TitleCase.

Examples:
- Button.tsx
- UserProfile.tsx"

---

## Example Convention File

react/component-filenames.json

{
  "id": "component-filenames",
  "label": "React component filename convention",
  "category": "components",
  "options": [
    {
      "id": "title-case",
      "label": "TitleCase filenames",
      "value": "React component files MUST be named using TitleCase.

Examples:
- Button.tsx
- UserProfile.tsx"
    },
    {
      "id": "kebab-case",
      "label": "kebab-case filenames",
      "value": "React component files MUST be named using kebab-case.

Examples:
- button.tsx
- user-profile.tsx"
    }
  ]
}

---

## Selection Semantics

- Exactly **one option** MUST be selected per convention file
- Options within a file are mutually exclusive
- Cross-file conflicts are not handled in v1

---

## AGENTS.md Output Rules (Compiler Contract)

When generating AGENTS.md, the consumer MUST:

1. Collect all selected options
2. Concatenate their value fields
3. Preserve original formatting
4. Separate entries with a blank line

No additional text, rewording, or normalization is permitted.

---

## Contribution Guidelines (Required Constraints)

All contributions MUST adhere to the following:

- One PR SHOULD modify or add **one convention file**
- Convention wording MUST:
  - use normative language (MUST, MUST NOT, SHOULD)
  - be enforceable by an automated agent
  - avoid subjective phrasing (e.g. “cleaner”, “better”)
- Each convention MUST:
  - represent a real, commonly used practice
  - offer alternatives if the choice is subjective

---

## Non-Goals (v1)

The following are explicitly out of scope:

- Bundles or presets
- Cross-stack dependencies
- Option compatibility rules
- Execution or validation logic
- UI implementation
- Agent behavior beyond emitted text

---

## Forward Compatibility

Future versions MAY add:
- JSON schema validation
- Bundles / presets
- Cross-convention exclusions
- Stack metadata

No v1 convention files should assume these features exist.

---

## Design Principle

This repository defines **constraints, not preferences**.  
It provides **choices, not defaults**.
