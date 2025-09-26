# Dependency Audit — 2025-09-25

Scope
- Repository: Portfolio-
- Goal: Audit dependencies across all package managers; report vulnerabilities (IDs, severity, fixed versions) and available updates; skip/batch majors and note breaking changes; produce this markdown summary.

Summary
- Package managers detected: None (no package.json, yarn.lock, pnpm-lock.yaml, requirements.txt, Pipfile, poetry.lock, pom.xml, build.gradle, Gemfile, go.mod, Cargo.toml found).
- Third‑party runtime dependencies referenced directly:
  1) Font Awesome Kit (loaded via CDN)
     - Reference: <script src="https://kit.fontawesome.com/0c2b53febd.js" crossorigin="anonymous"></script>
     - Version: Not pinned (Font Awesome “Kit” serves a dynamic build; exact version may change over time based on kit settings)
     - Integrity (SRI): Not used
     - Usage: Icons throughout index.html

Vulnerability findings
- Package‑manager advisories: Not applicable (no manifests/locks detected).
- CDN asset (Font Awesome Kit): No specific CVEs were identified for the kit loader itself at the time of this audit. However, the kit’s version is not pinned, and no Subresource Integrity (SRI) hash is provided. This introduces supply‑chain and drift risk rather than a known CVE.
  - Risk type: Unpinned third‑party script; potential for breaking changes or malicious supply‑chain modifications if upstream is compromised.
  - Recommended mitigation: Pin to a specific, known version (e.g., CDNJS jsDelivr) with SRI, or self‑host the assets.

Available updates and recommendations
- Font Awesome:
  - Current: Dynamic kit (unknown exact version).
  - Suggested minor/patch update path: Replace kit with a pinned v6.x line from a reputable CDN and add SRI. Example (update the version to the latest 6.x minor at the time of change and refresh the SRI):
    <script src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/js/all.min.js" integrity="sha512-<SRI-HASH-HERE>" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
    or use the CSS build if only icons/fonts are needed:
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css" integrity="sha512-<SRI-HASH-HERE>" crossorigin="anonymous" referrerpolicy="no-referrer"/>
  - Alternative: Self‑host the required Font Awesome files within the repo to avoid runtime CDN dependency.

Major upgrades — skip/batch and breaking changes
- Font Awesome major version changes (e.g., 5 → 6, or 6 → 7) often introduce breaking changes:
  - Icon style/name changes and renames (e.g., some icons move between families or change prefixes)
  - Possible license and asset structure differences
  - In projects using the JS kit, changes in kit behavior or loader defaults can alter rendering
- Recommendation: Batch any major upgrade work into a dedicated task with manual verification of all icon names/classes across the site. Do not auto‑apply majors in this pass.

Other security best practices noted (unrelated to dependency managers but relevant)
- External links with target="_blank" should include rel="noopener noreferrer" to prevent reverse‑tabnabbing.
- Consider a Content Security Policy (CSP) to narrowly permit required CDNs only.

Action items
1) Decide whether to:
   - Pin Font Awesome to the latest safe 6.x release with SRI, or
   - Self‑host the Font Awesome assets and remove the runtime CDN dependency.
2) Add rel="noopener noreferrer" to external links using target="_blank" (e.g., social links) as a small hardening step.

Notes
- Because there are no package managers in this repository, there are no automatic patch/minor updates to apply via a lockfile. The only actionable update is to change how Font Awesome is sourced (pin/SRI or self‑host).

Reviewer prompt
- Would you like me to implement the recommended patch‑level change now (replace the dynamic kit with a pinned Font Awesome 6.x and SRI) and harden external links? I’ll verify the page renders correctly afterward. Majors would be deferred and batched, as requested.