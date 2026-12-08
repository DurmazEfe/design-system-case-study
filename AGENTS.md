# Engineering Guidelines

## Context

This repository is a Design System Engineer technical assessment.

## Conventions

- Use the existing standalone Angular application, strict TypeScript and template
  checking, and component SCSS. Keep reusable components under
  `src/app/design-system` and usage examples in the showcase.
- Follow the existing `ds-` selector convention for reusable components.
  Keep component templates, styles, and tests alongside their TypeScript.
- Use the shared CSS custom properties for brand-dependent values. Check that
  token changes work under both Luma and Nova and through the brand switcher.

## Source of truth

- README.md defines assignment requirements.
- INTERVIEW-TOPICS.md provides discussion topics.

## Development

- Keep work proportional to the four-hour assessment. Prioritize a clear
  component API, maintainable code, accessibility, and representative examples 
  over production completeness.
- Investigate before implementing.
- Surface assumptions and significant trade-offs.
- Agree on architectural decisions before execution.
- Use the README and Alert handoff as the sources of requirements. Surface
  ambiguities that materially affect the public API, semantics, or interactions.
  Record agreed assumptions and trade-offs with the relevant usage examples.
- Keep reusable behavior independent of the showcase. Preserve starter behavior
  that callers rely on except where an agreed change requires otherwise.
- Avoid unrelated refactoring.

## Verification

- Use the existing Angular and Vitest test setup for focused behavior tests.
  Run `npm test -- --watch=false` and `npm run build` before submission.
- Check examples in a browser with both brands, narrow and nested layouts,
  wrapped content, and keyboard navigation. Review focus after dismissal,
  announcement behavior, and Card image alternatives where applicable.
- Consider accessibility and responsive behavior.
- Report which checks ran, what remains unverified, and any known limitations.
- Never weaken tests solely to make them pass.

## Change management

- Respect the current task phase. During discovery, inspect and report without
  editing files, installing dependencies, or committing.
- During authorized development, keep changes focused and preserve the starter
  commit. Commit coherent increments and retain the full history for submission.
- Keep main stable and use focused feature or fix branches for meaningful
  implementation scopes, such as individual components.
- Keep dependent changes in stacked branches or pull requests only when
  justified. Avoid unnecessary branching and integration complexity.
- Follow Conventional Commits for commit messages.
- Do not commit, push, create or merge pull requests without approval.
- Review AI-generated changes against the brief, the design reference, and
  observed behavior. Keep track of consequential decisions and corrections
  for the interview.