"""Check ten project roles and coordination policy, not live Codex orchestration."""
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
    def test_concurrency(self):
        config = tomllib.loads((ROOT / ".codex/config.toml").read_text(encoding="utf-8"))
        self.assertEqual(set(config), {"agents"})
        self.assertEqual(set(config["agents"]), {"enabled", "max_concurrent_threads_per_session"})
        self.assertIs(config["agents"]["enabled"], True)
        cap = config["agents"]["max_concurrent_threads_per_session"]
        self.assertIs(type(cap), int)
        self.assertEqual(cap, 4)

    def test_role_schema_and_scope(self):
        definitions = list((ROOT / ".codex/agents").glob("*.toml"))
        self.assertEqual({path.stem for path in definitions}, ROLES)
        for path in definitions:
            with self.subTest(role=path.stem):
                role = tomllib.loads(path.read_text(encoding="utf-8"))
                # No misleading role-level permission overrides or new tool access.
                self.assertEqual(set(role), {"name", "description", "developer_instructions"})
                self.assertEqual(role["name"], path.stem)
                for key in ("description", "developer_instructions"):
                    self.assertIsInstance(role[key], str)
                    self.assertTrue(role[key].strip())
                instructions = role["developer_instructions"]
                for phrase in ("Do not spawn more agents", "no independent merges",
                               "v1.16 Hallmark acceptance applies to that release only",
                               "private work requires separate authorisation"):
                    self.assertIn(phrase, instructions)
                if path.stem in REVIEWERS:
                    self.assertIn("Review only: do not edit files", instructions)
                    self.assertIn("inherit parent permissions", instructions)
                    self.assertIn("separate read-only parent session", instructions)

    def test_documentation_and_scope(self):
        guide = (ROOT / "docs/AI_ENGINEERING_TEAM.md").read_text(encoding="utf-8")
        instructions = (ROOT / "AGENTS.md").read_text(encoding="utf-8")
        standards = (ROOT / "ENGINEERING_STANDARDS.md").read_text(encoding="utf-8")
        self.assertIn("docs/AI_ENGINEERING_TEAM.md", instructions)
        self.assertIn("Lead Engineering Agent", instructions)
        self.assertIn("cap four", instructions)
        self.assertIn("four-child-thread cap", standards)
        for name in ROLES:
            self.assertIn(name, guide)
        for phrase in ("pa-theme-changelog", "theme ID", "inline documentation", "unpublished"):
            self.assertIn(phrase, instructions)
            self.assertIn(phrase, guide)
        self.assertIn("v1.16", guide)
        self.assertIn("not a standing waiver", standards)
        self.assertIn("does not override the parent", guide)
        self.assertIn("separate read-only parent session", instructions)
        self.assertIn("automatically", guide)
        self.assertIn("keep the patch local", instructions)

    def test_impeccable_routing_is_conditional(self):
        """Design guidance does not install tools or supersede approved JRV rules."""
        role = tomllib.loads((ROOT / ".codex/agents/ui_ux_design_engineer.toml").read_text(encoding="utf-8"))
        instructions = role["developer_instructions"]
        guide = (ROOT / "docs/AI_ENGINEERING_TEAM.md").read_text(encoding="utf-8")
        for phrase in ("Use Impeccable when available", "JRV Design System is authoritative",
                       "Hallmark", "Modern Web Guidance", "do not claim the skill ran",
                       "without separate approval"):
            self.assertIn(phrase, instructions)
        for phrase in ("Impeccable 4.3.1", "does not establish installation",
                       "conditional guidance only", "four-thread cap"):
            self.assertIn(phrase, guide)
