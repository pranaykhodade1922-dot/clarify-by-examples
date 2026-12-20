# Contributing

Browse [first issues](https://github.com/Afnan-0206/clarify-by-examples/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22good%20first%20issue%22). Check for a PR or active volunteer and leave a short comment with your plan. Fork the repository, clone your fork and create a branch with `git switch -c fix/short-name`.

Follow the issue's verification steps. Push your branch to your fork and open a PR against `Afnan-0206/clarify-by-examples:main`. Put `Closes #123` on its own line with the actual issue number. Keep the Example and Verification headings and fill them in. Include text results even when attaching screenshots.

Contributor checks validate the structure of labeled tasks and look for evidence sections on linked PRs. They do not judge correctness. The separate Checks workflow runs project tests. Maintainers review scope and evidence before merging.

Start with an example. A useful report includes a short ticket, one input, two plausible outcomes and the evidence that resolves the choice. Synthetic values are fine. Leave credentials, personal records and confidential code out of submissions.

## Local workflow

Use Git and Node.js 22 or newer. There are no dependencies to install.

| Command | Purpose |
| --- | --- |
| `npm run demo` | Watch one example expose a wrong implementation |
| `npm test` | Test packaging assumptions, comparison logic, trial tools and saved release examples |
| `npm run validate` | Check each synthetic project against the reference and two defective versions |
| `npm run score` | Replay the saved pilot and summarize the results |
| `npm run check` | Run the full test, validation and scoring sequence |
| `npm run bundle` | Create skill and playground ZIPs in `dist/` from the committed contents of HEAD |

## Where to make changes

- Keep the main workflow in [SKILL.md](skills/clarify-by-example/SKILL.md) concise. Put optional depth in the relevant reference or example.
- Add tests for both when the assistant should ask and when repository evidence should settle the question. Include a case where the obvious implementation fails.
- Keep the recorded pilot immutable. For new tickets, start with a separate fixture and a fresh evaluation group. Follow the [protocol](evaluations/protocol.md) to avoid disclosing answers.
- Keep optional tools offline and ensure the core skill remains usable without Node.js.

Use a branch and open a pull request with the input, expected behavior, actual evidence and any remaining gaps. GitHub runs the checks on Linux and Windows.

## Reporting sensitive issues

Do not post sensitive details in issues. Contact the repository owner privately with a minimal reproduction. Review any unfamiliar JavaScript before running it. The evaluation tools execute local code.
