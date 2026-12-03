"""Check ten project roles and coordination configuration, not live orchestration."""
from pathlib import Path
import tomllib
import unittest

ROOT = Path(__file__).resolve().parents[2]
ROLES = {
    "nextjs_react_engineer", "ui_ux_design_engineer", "gsap_animation_engineer",
    "performance_engineer", "accessibility_engineer", "technical_seo_engineer",
    "security_engineer", "qa_testing_engineer", "vercel_devops_engineer",
    "documentation_engineer",
}
REVIEWERS = {"performance_engineer", "accessibility_engineer", "security_engineer"}


class AgentConfigurationTests(unittest.TestCase):
    def test_concurrency_and_role_schema(self):
        config = tomllib.loads((ROOT / ".codex/config.toml").read_text(encoding="utf-8"))
        self.assertEqual(set(config), {"agents"})
        self.assertIs(config["agents"]["enabled"], True)
        self.assertEqual(config["agents"]["max_concurrent_threads_per_session"], 4)
        definitions = list((ROOT / ".codex/agents").glob("*.toml"))
        self.assertEqual({path.stem for path in definitions}, ROLES)
        for path in definitions:
            with self.subTest(role=path.stem):
                role = tomllib.loads(path.read_text(encoding="utf-8"))
                self.assertEqual(role["name"], path.stem)
                self.assertTrue(role["description"].strip())
                self.assertTrue(role["developer_instructions"].strip())
                allowed = {"name", "description", "developer_instructions"}
                if path.stem in REVIEWERS:
                    allowed.add("sandbox_mode")
                    self.assertEqual(role["sandbox_mode"], "read-only")
                self.assertEqual(set(role), allowed)
                self.assertIn("Do not spawn more agents", role["developer_instructions"])
                self.assertIn("no independent merges", role["developer_instructions"])

    def test_documentation_and_scope(self):
        guide = (ROOT / "docs/AI_ENGINEERING_TEAM.md").read_text(encoding="utf-8")
        instructions = (ROOT / "AGENTS.md").read_text(encoding="utf-8")
        self.assertIn("docs/AI_ENGINEERING_TEAM.md", instructions)
        self.assertIn("Lead Engineering Agent", instructions)
        self.assertIn("cap four", instructions)
        for name in ROLES:
            self.assertIn(name, guide)
        for phrase in ("pa-theme-changelog", "theme ID", "inline documentation", "unpublished"):
            self.assertIn(phrase, instructions)
            self.assertIn(phrase, guide)
