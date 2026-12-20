# Repository Rules: ONS Insights

## Mandatory Rule 1: Always Synchronize `website.md`
`website.md` in the repository root serves as Claude's "eyes" and the definitive offline digest of the entire live site (all verbatim texts, component architectures, styling tokens, and interactive features).

Whenever you make **any** update to the website (copy edits, new components, styling changes, features, or links):
1. Immediately update `website.md` to reflect the changes verbatim.
2. Ensure no section is reduced to vague placeholders.
3. Include the updated `website.md` in the same git commit as your code changes.

## Mandatory Rule 2: Auto-Commit and Push Policy
For any AI agent operating in this repository:
After every successful code update, feature addition, bug fix, or documentation change:
1. Stage all modifications:
   ```bash
   git add .
   ```
2. Create a clean, conventional commit message:
   ```bash
   git commit -m "<type>: <brief description of changes>"
   ```
3. Push directly to GitHub:
   ```bash
   git push origin main
   ```
   *Note: Authentication is preconfigured locally with the repository's dedicated Personal Access Token (`http.extraHeader`). Never remove or overwrite this authentication header.*
4. Verify the push output to ensure it was successfully accepted by remote.
