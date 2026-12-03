"""Check project agent configuration, not live orchestration or permissions."""
from pathlib import Path
import tomllib
import unittest

ROOT = Path(__file__).resolve().parents[2]
ROLES = {
    "project_architect", "frontend_developer", "shopify_developer",
    "backend_developer", "qa_engineer", "performance_engineer",
    "security_auditor", "documentation_engineer",
}
REVIEWERS = {"project_architect", "performance_engineer", "security_auditor"}


class AgentConfigurationTests(unittest.TestCase):
    def test_concurrency_and_role_schema(self):
        config = tomllib.loads((ROOT / ".codex/config.toml").read_text(encoding="utf-8"))
        self.assertIs(config["agents"]["enabled"], True)
        self.assertEqual(config["agents"]["max_concurrent_threads_per_session"], 8)
        definitions = list((ROOT / ".codex/agents").glob("*.toml"))
        self.assertEqual({path.stem for path in definitions}, ROLES)
        for path in definitions:
            with self.subTest(role=path.stem):
                role = tomllib.loads(path.read_text(encoding="utf-8"))
                self.assertEqual(role["name"], path.stem)
                self.assertTrue(role["description"].strip())
                self.assertTrue(role["developer_instructions"].strip())
                self.assertNotIn("mcp_servers", role)
                self.assertNotIn("approval_policy", role)
                if path.stem in REVIEWERS:
                    self.assertEqual(role.get("sandbox_mode"), "read-only")
                else:
                    self.assertNotIn("sandbox_mode", role)

    def test_documentation_and_scope(self):
        guide = (ROOT / "docs/AI_ENGINEERING_TEAM.md").read_text(encoding="utf-8")
        instructions = (ROOT / "AGENTS.md").read_text(encoding="utf-8")
        self.assertIn("docs/AI_ENGINEERING_TEAM.md", instructions)
        for name in ROLES:
            self.assertIn(name, guide)
        shopify = tomllib.loads((ROOT / ".codex/agents/shopify_developer.toml").read_text(encoding="utf-8"))
        for phrase in ("pa-theme-changelog", "exact theme ID", "inline documentation", "unpublished"):
            self.assertIn(phrase, shopify["developer_instructions"])
