# Dependency maintenance

Dependabot opens weekly review-first pull requests for the applicable manifests and GitHub Actions. There is no auto-merge. Keep existing SHA pins and review upstream changes before accepting updates.

The weekly dependency-audit workflow blocks every advisory in `requirements-audit.txt`, a complete pinned dependency snapshot (Python 3.12). It uses `pip-audit --strict --disable-pip --no-deps`; no target package is installed or executed by this audit. Runtime, optional and build/test dependencies are included where declared. This snapshot is not a claim about arbitrary caller-installed packages or optional external services.

Regenerate the snapshot when a dependency manifest changes. Review the diff, run the audit and the full regression/install gate before merging. Keep the snapshot aligned with the existing uv.lock/requirements-ci.lock when present. Do not suppress advisories to obtain green CI.

The ASR snapshot targets Apple Silicon/macOS 14+ and Python 3.12; newer patched torch wheels require macOS 14+. ASR/model downloads and live recording are not part of this gate. Node is 24 LTS in CI and both Debian bookworm Dockerfiles. Container builds require an available Docker builder; source tests alone do not prove container viability.

The npm lockfile is audited for production and development at `--audit-level=low`: all known advisories block CI. The existing production-only MeetingBot gate is not weakened. Node 24 LTS is the tested runtime.

Minimatch maintenance: the legacy 3.x consumers use the repository-owned
[callable API adapter](../backend/vendor/minimatch-compat/README.md), backed by
unmodified upstream minimatch 11.0.10. The two reviewed 10.x consumers have
separate parent-scoped 11.0.10 overrides. This is an explicit compatibility
migration, not an advisory exemption. Keep `tests/minimatch-compat.cjs`, both
npm audit gates and clean-install resolution checks when updating these chains.

OpenTelemetry API 1.45.2 fixes GHSA-mf5v-w3w3-f6cg (trace-context parsing denial of service). Keep the SDK, OTLP exporters and proto packages aligned at 1.45.2 with their exact 0.66b2 companion dependencies. Bumping the API alone conflicts with the SDK's exact dependency. Validate resolution on the documented macOS/Python target and run a fresh advisory scan. Updating this snapshot does not deploy services or attest existing ASR installations.

The npm lockfile uses fast-xml-parser 5.12.1 (patched floor 5.12.0) for GHSA-474x-hrwr-fgx4. This remains within both parent packages' existing 5.x ranges; only its required fast-xml-builder/is-unsafe companions changed. Do not suppress the production or all-dependency audit gates.
