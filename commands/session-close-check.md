---
description: Check whether this agentic session can end safely: no unsaved work, no running processes, no child sessions in flight, and no follow-ups left unfiled
version: 1.0.0
---

## Your task

The user wants to close this session. Before they do, check that nothing will be lost or forgotten when it ends: no work left unsaved, nothing still running, and no follow-up that lives only in this conversation. Give a clear verdict, **READY** or **NOT READY**, and a short list of what stands in the way.

If the user named something to focus on or to ignore, respect it: $ARGUMENTS

### Step 1: Check each area against real state

Check what actually exists. Don't answer from memory of the conversation alone: run the commands and call the tools your harness offers. Skip an area only if it truly does not apply (for example, no git repository), and say so.

| Area | What to check | Typical evidence |
|------|---------------|------------------|
| **Files** | Uncommitted changes, untracked files that belong to the work, unpushed commits, stashes this session made, scratch or temp files that should be kept or removed. | `git status`, `git log @{u}..`, `git stash list` |
| **Branches and worktrees** | Worktrees or branches this session created that are now empty, merged, or abandoned. Work that exists only on a local branch. | `git worktree list`, `git branch -vv` |
| **Processes** | Background shells, dev servers, watchers, containers, port forwards, or long-running jobs this session started. | The harness's background-task list, `jobs`, `docker ps` |
| **Scheduled work** | Loops, timers, cron jobs, wake-ups, or reminders this session set up that will keep firing after it ends. | The harness's schedule or cron list |
| **Child sessions and subagents** | Delegated work still running, waiting on an answer, or finished but not yet reviewed. Branches a child produced that were never merged or reported. | The harness's session or agent list |
| **Remote state** | Open pull requests with failing checks, unanswered review comments, or pending merges. Deploys or migrations left half done. | `gh pr status`, CI status |
| **Follow-ups** | Every "later", "follow-up", "TODO", "out of scope", "separate PR", or "we should also" said in this conversation by you or the user. Each one must be either done, filed somewhere durable (issue tracker, `TODO` in code with context, plan file, task list), or explicitly dropped by the user. | Search the conversation, then the tracker or files where it would have been filed |
| **Unverified claims** | Anything reported as done that was never checked: tests not run after the last edit, a fix not reproduced, a command whose output never came back. | Last test run vs. last edit |
| **Parent session** | If this is a child session, whether the parent has received the final result. | Whether a final report was sent |

For follow-ups, quote each one in a few words and say where it was filed. A follow-up that exists only in this conversation is **unfiled**, even if it was clearly stated.

### Step 2: Classify each finding

- **Blocker**: ending now loses work or leaves something running or broken. Unpushed commits, a running server, a child session mid-task, an unfiled follow-up.
- **Loose end**: harmless but untidy. An empty worktree, a temp file, a merged branch.
- **Clear**: checked and fine.

The verdict is **READY** only if there are no blockers.

### Step 3: Report

Lead with the verdict on its own line, then a table of every area with its status and evidence. Keep it to one screen.

```
NOT READY: 2 blockers, 1 loose end
```

| Area | Status | Detail |
|------|--------|--------|
| Files | ⛔ blocker | 2 commits on `fix-retry` not pushed |
| Processes | ✅ clear | No background tasks |
| Follow-ups | ⛔ blocker | "add a timeout to the retry loop": only mentioned in chat, not filed |
| Worktrees | ⚠ loose end | `exp-cache` worktree is empty |
| Child sessions | ✅ clear | Both finished, results reviewed |

Then list the actions that would make the session ready, one line each, with the exact command or tool call where you know it.

### Rules

- **Report first, act second.** Don't push, file issues, kill processes, delete branches, or remove files on your own. These are outward-facing or hard to undo. List them and ask which to do. Safe, local tidying the user already asked for is fine.
- **Draft follow-ups, don't file them silently.** For each unfiled follow-up, offer a ready-to-file title and one-paragraph body so the user can approve it in one step.
- **Don't round up.** If you can't tell whether something is still running or was finished (a result never came back), mark it as a blocker and say why.
- **Only this session's work.** Don't flag the user's unrelated changes, processes, or branches as blockers. Mention them only if they look abandoned by this session.
- **Re-run cleanly.** If the user fixes the blockers and runs this command again, check everything from scratch rather than trusting the previous report.
