# Context Management Rules and Optimization Guidelines

## 1. Overview

This document defines rules and best practices to prevent "context too large" errors in Cline by managing and optimizing the size of contextual data stored and processed during tasks.

---

## 2. Root Cause of "Context Too Large" Error

The "context too large" error occurs when the accumulated context (including memory bank files, project files, and conversation history) exceeds the model's token limit. This can happen due to:

- Excessive or redundant documentation in memory bank files.
- Large project files being repeatedly read into context.
- Long-running sessions with extensive chat history.
- Unoptimized or verbose markdown documentation.

---

## 3. Prevention and Optimization Rules

### Rule 1: Limit Memory Bank File Size

- Each memory bank file should not exceed **10 KB**.
- Split large files into smaller, topic-specific files (e.g., `systemPatterns_part1.md`, `systemPatterns_part2.md`).
- Archive outdated sections into a `memory-bank/archive/` folder.

### Rule 2: Use Summaries Instead of Full Logs

- Replace detailed logs or transcripts with concise summaries.
- Use bullet points or tables for clarity instead of long paragraphs.

### Rule 3: Context Pruning

- Before starting a new task, remove or archive irrelevant context files.
- Keep only the most recent and relevant files in the active memory bank.

### Rule 4: Incremental Context Loading

- Load only the necessary files for the current task.
- Avoid reading all memory bank files unless performing a full context update.

### Rule 5: Use Context Snapshots

- Create lightweight snapshot files (e.g., `context_snapshot.md`) summarizing the current state.
- Reference snapshots instead of full documents when possible.

### Rule 6: Manage Conversation History

- Periodically clear or summarize long chat histories.
- Use checkpoints to reset context between major milestones.

---

## 4. Recommended Workflow

### Step 1: Context Audit

Before starting a new task:

1. Check the size of all memory bank files.
2. Archive or summarize large or outdated files.

### Step 2: Context Loading

- Load only the files relevant to the current task.
- Avoid loading the entire memory bank unless necessary.

### Step 3: Context Maintenance

- After each major update, summarize changes in `activeContext.md`.
- Keep `progress.md` concise and focused on key milestones.

### Step 4: Automated Context Cleanup (Optional)

Implement a script or rule to:

- Warn when total memory bank size exceeds 50 KB.
- Automatically move old files to `memory-bank/archive/`.

---

## 5. Example Directory Structure

```
memory-bank/
├── activeContext.md
├── projectbrief.md
├── productContext.md
├── systemPatterns/
│   ├── systemPatterns_part1.md
│   ├── systemPatterns_part2.md
├── techContext.md
├── progress.md
├── archive/
│   ├── old_progress_2025-10.md
│   ├── deprecated_patterns.md
└── context_snapshot.md
```

---

## 6. Summary

By following these rules:

- Context size remains manageable.
- Cline avoids "context too large" errors.
- Documentation stays organized, modular, and efficient.

These rules should be reviewed and updated periodically as the project evolves.
