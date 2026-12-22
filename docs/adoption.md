# Getting from a first try to a second ticket

[Install the skill](install.md) · [Report your first experience](https://github.com/Afnan-0206/clarify-by-examples/issues/new?template=first_try.md)

**Start with developers reviewing a small AI-generated fix.** Give them a way to catch a plausible misunderstanding in one minute. A reviewer can reuse the exact input in a pull request, and a product owner can settle it without reading code.

## Evidence and limits

| Signal | Product decision |
| --- | --- |
| In the [2025 Stack Overflow survey](https://survey.stackoverflow.co/2025/), 66% cited AI solutions that were close but incorrect as a frustration. The survey did not measure this skill. | Lead with a wrong implementation that passes an obvious test. Reverse the upload to expose it. |
| [Developers discuss asking for questions before starting](https://www.reddit.com/r/ClaudeAI/comments/1wogcwa/ask_me_any_questions_before_starting/). [Another discussion](https://www.reddit.com/r/ClaudeAI/comments/1xrtmvs/asking_claude_what_do_you_need_to_know_before/) illustrates how familiar that prompt already is. These are anecdotes. | Give away a small prompt. Show when the installed version can resolve a decision from local evidence and skip the interruption. |
| [Grill Me](https://github.com/mattpocock/skills/blob/main/docs/productivity/grill-me.md) explores a plan through multiple rounds. [ClarifyCodeBench](https://arxiv.org/abs/2607.00711) evaluates the efficiency of clarification. [SWE-Clar](https://arxiv.org/abs/2610.31854) evaluates understanding separately from delivery. Neither benchmark evaluates this project. | Focus on a single ambiguous behavior and a test that can fail. Measure unnecessary questions and correctness separately. |
| The [local pilot](../evaluations/RESULTS.md) found a one-ticket difference between this skill and a short prompt. | Run a fresh comparison on unseen tickets before claiming better results. Publish misses and where plain prompting works equally well. |

## What we tested

GitHub CLI installed the private v2.0.0 release into four isolated Windows projects. Codex, Cursor and GitHub Copilot used `.agents/skills/clarify-by-example`. Claude Code used `.claude/skills/clarify-by-example`. This verifies file placement. Automatic activation, model behavior and host-specific permissions need separate in-editor testing.

The [browser demo](index.html) runs eight possible decisions across four tickets. Chrome checks covered phone and desktop widths, prompt copying, correct pass/fail pairs and absence of network requests. The demo is deterministic. It cannot measure model reliability.

## Run a small usability study

Use the [GitHub traffic report](https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository) for discovery signals. Ask participants directly about repeat use. Downloads and clones alone cannot establish it.

1. Invite five testers who work with imports, reports or checkout logic. Include a reviewer and someone who writes tickets. Use synthetic data first.
2. Ask each person to choose a demo rule, then try one unresolved ticket and one with a documented rule in an approved project. Record whether setup worked, time to a useful check, unnecessary questions, and whether the check exposes a plausible bug.
3. Compare against the short prompt on comparable unseen tasks in fresh sessions with the same model and tools. Alternate which condition goes first. Have a reviewer who cannot see the condition grade the expected result against a rule fixed beforehand.
4. After seven days, ask whether they used it again without prompting. Count people who tried, succeeded and returned separately. Collect only voluntary anonymized feedback. Exclude maintainer checks.
5. Use three unassisted repeat users out of five as a working target for another pilot. This is a design threshold, not a statistically reliable estimate. If installs fail, fix setup. If checks are weak, add the anonymized failures to a new holdout set. If people prefer the short prompt, keep it prominent.

[Open the optional feedback form](https://github.com/Afnan-0206/clarify-by-examples/issues/new?template=first_try.md)

## Testing the current version

Use the [behavior scenarios](behavior.md) to test ambiguous replies, corrections, changing scope and missed regressions.

Keep v3 results separate from the original v2 pilot. Record the assistant version, operating system, skill revision and installation scope. Check file placement and actual invocation separately. If the assistant gives a useful answer but does not expose whether it loaded the skill, mark activation as unconfirmed.

Include one documented rule where another question would waste time. For an ambiguous ticket, capture the question, the confirmed rule and whether the resulting test rejects a plausible incorrect implementation. Record missing evidence and negative results alongside successful trials.
