# Mandatory Rule: Always Keep website.md Up to Date

`website.md` in the repository root serves as Claude's "eyes" and the authoritative single source of truth for the entire ONSInsights website (structure, components, exact text copy, design tokens, features, and links).

## Instructions for All Agents:
Whenever you add, modify, delete, or refine any part of the website:
1. **Identify the affected sections**: Check whether text copy, headings, component structure, design tokens, links, or features were changed.
2. **Update `website.md`**: Reflect the exact changes in `website.md` so that it matches the current codebase verbatim.
3. **Keep it comprehensive**: Never strip out verbatim texts or simplify sections into vague placeholders. Keep every section accurate and complete.
4. **Stage together**: Stage `website.md` alongside your code changes in the same commit before pushing to remote:
   ```bash
   git add .
   git commit -m "<type>: <description including website.md update>"
   git push origin main
   ```
