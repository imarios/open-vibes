---
description: Summarize this session's conclusions as a short, evidence-backed report and send it to the parent session that started it
version: 1.0.0
---

## Your task

This session is a child: it was started, forked, or nested by a parent session that is waiting for the result. Write the report the parent needs to carry on without reading this conversation, and deliver it to the parent.

Anything the user added, such as what to stress or a question the parent asked: $ARGUMENTS

The parent sees only this report. It cannot see your tool output, your files in progress, or your reasoning. Write for a reader who knows the original brief and nothing else.

### Step 1: Gather the facts

1. **Re-read the brief.** Find what the parent asked for: the task, the definition of done, and any questions it wanted answered. Answer those first.
2. **Check what is true now**, not what you remember: commits and the branch they are on, pushed or not, PRs, test results after the last edit, files written, processes still running.
3. **Separate findings by confidence**: verified (test passed, reproduced, output seen), inferred (reasoned from code, not run), and unknown.

### Step 2: Write the report

Use this structure. Drop a section only if it is truly empty.

```
STATUS: done | partial | blocked | abandoned
<One sentence: the outcome in plain words.>

ANSWERS
- <Each question from the brief, answered directly.>

KEY FINDINGS
- <What was learned that changes the parent's picture. Lead with the most
  important. Each with its evidence: a number, test name, file:line, commit.>

ARTIFACTS
- Branch: <full ref>, <pushed | local only>, <N commits ahead of base>
- PR: <link or none>
- Files: <paths created or changed that the parent should know about>

DECISIONS MADE
- <Choices made here that the parent didn't specify, and why. Flag any the
  parent should confirm.>

NOT DONE / OPEN
- <What is left, what was skipped, what was not verified.>
- <Follow-ups found, and whether each is filed (where) or still needs filing.>

NEEDS FROM PARENT
- <Decisions, approvals, merges, or information only the parent can give.
  "Nothing" if none.>
```

Writing rules:

- **Short.** Aim for under 300 words. The parent is coordinating several things. Link or name files instead of pasting them.
- **Evidence beside every claim.** "Fixed" is not enough; "fixed, `test_retry_timeout` now passes" is.
- **Say what is not verified.** Never let "done" cover work that was not checked. Use `partial` when in doubt.
- **No transcript replay.** Report conclusions, not the path you took to them. Include a dead end only if it saves the parent from trying it again.
- **Name the work where it lives.** If changes are on this session's own branch or worktree, say so plainly: the parent's checkout does not have them until that branch is merged.

### Step 3: Deliver it

1. **Use the harness's channel to the parent** if there is one: a send-message tool addressed to the parent session or agent, a task-result return, or a status file the parent is watching. Use the parent's id as given in the brief or the harness context. Never guess an address.
2. **If you are a subagent whose final reply is returned to the parent**, make the report your final reply and end there.
3. **If there is no channel**, or sending fails, print the report in full and tell the user: "I couldn't reach the parent session; paste this into it." Don't claim it was sent.

After sending, confirm in one line where it went. If the parent replies with a follow-up, answer that; don't start new work it didn't ask for.

### Rules

- **Report, don't decide for the parent.** Present options with a recommendation; leave merges, PR creation, and scope changes to the parent unless the brief gave them to you.
- **Run `/session-close-check` first if it is available**, or do its checks, so the report's OPEN section is complete.
- **One report per conclusion.** For a milestone or a blocker mid-task, send a shorter version with `STATUS: in progress` or `blocked` and only the sections that changed.
