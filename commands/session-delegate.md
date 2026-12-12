---
description: Hand a task to a new child session with a self-contained brief, and make this session responsible for tracking it until its result is verified
version: 1.0.0
---

## Your task

Move a task out of this session into a new nested (child) session, and keep the two in sync. The child does the work. This session, the parent, owns the outcome: it tracks progress, answers the child's questions, and verifies the result before calling it done.

The task to delegate: $ARGUMENTS

If no task was given, delegate the task currently in progress in this session. If it is unclear which task is meant, ask in one line before starting anything.

### Step 1: Decide it is worth a child

A child session costs a full context and a handoff. Delegate only when the task:

- stands on its own and ends in something concrete (a branch, a PR, a report, an answer);
- can run without needing this session's results mid-way;
- won't touch the same files as work happening here.

If it fails these tests, say so and suggest doing it here or in a short-lived subagent instead. Don't delegate anyway.

### Step 2: Write the brief

The child knows only what the brief says. Write it like a handoff to a capable colleague who missed the meeting.

```
GOAL
<What to achieve and why it matters, in two or three sentences.>

CONTEXT
<What is already known, decided, or ruled out. Relevant files, functions,
commits, links. Synthesize; don't say "see above" or "based on our findings".>

SCOPE
- In: <what to change or investigate>
- Out: <what not to touch; files owned by the parent or other children>

DONE WHEN
- <Concrete, checkable conditions: tests pass, PR open, question answered.>

WORKSPACE
<Own branch/worktree name and base, or "read-only, no commits".>

SYNC PROTOCOL
- Parent session: <parent's id or name, so the child can reach it>
- Report to the parent when: done, blocked, a decision is needed outside the
  scope, or a milestone is reached: <list milestones, if any>.
- Report format: STATUS line, findings with evidence, artifacts, open items,
  needs-from-parent. (Use /session-report if available.)
- Don't widen scope, merge, or push to shared branches without the parent's OK.
- Before finishing, check nothing is left running or unfiled (/session-close-check
  if available), then send the final report.
```

Choose the context mode deliberately: fork this conversation only when the child genuinely needs it and it is still short; otherwise start fresh with the brief.

### Step 3: Start the child

1. **Use the harness's own mechanism** for nested sessions: a start-session, spawn, fork, or background-agent tool. Give it the brief, a short descriptive title, and an isolated workspace (its own worktree or branch) if it will write code.
2. **Record its id** from the tool result. Never invent one.
3. **If the harness has no nested sessions**, say so, and offer the closest option: a background subagent, or printing the brief for the user to start a session by hand. Don't pretend a child was started.

### Step 4: Register the tracking in the parent

Make the delegation visible in this session so it can't be forgotten:

- Add the child to this session's task list or plan as a tracked step, with the child's id or link and its **done-when** conditions.
- Mark this session's own copy of the task as **delegated**, and stop working on it here. Parent and child must never edit the same files.
- Note which steps here are waiting on the child's result.

Then tell the user in two or three lines: what was delegated, the child's name or link, what it will report back, and what this session will do in the meantime.

### Step 5: Stay in sync until it is verified

- **Don't poll.** Wait for the child's reports or the harness's notification. If the harness offers no notification, check at natural points (before ending a turn, before a step that depends on it), not on a loop.
- **Answer questions promptly.** A blocked child is wasted time. If only the user can answer, ask them, and quote their answer back to the child exactly.
- **Send follow-ups to the same child.** Don't spawn a new session for a change to work already delegated.
- **Treat reports as claims.** When the child reports done, check the evidence yourself: read the diff, run the tests, open the PR. Only then mark the tracked step done.
- **Merge results deliberately.** The child's work lives on its own branch until merged. Name the branch by its full ref and ask the user before merging it here.
- **Close the loop.** Once verified, update the task list, unblock the waiting steps, and offer to archive the child session.

### Rules

- **One writer per file set.** If two children would touch the same files, run them one after the other, or isolate them in separate worktrees.
- **The parent owns the outcome.** "The child said it's done" is not done. Verified is done.
- **Keep the user informed, not flooded.** Relay what matters from each report in a line or two: status, the key finding, any decision needed.
