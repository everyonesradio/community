# 0002: Products expose their capabilities as APIs / agent tools

- **Status:** Proposed
- **Date:** 2026-11-30

## Context

The long-term plan (vision.md, Intelligence Layer) is an agent that lets artists personalise and combine music software in plain language. An agent can only work with software whose capabilities are discoverable and well-defined. Retrofitting that onto dozens of apps later is expensive.

## Decision

Every new Everyone product ships with a documented interface for what it can do: an HTTP API at minimum, and an MCP server once the product is past the experiment stage. The shared app template (Phase 01) includes this by default. Write actions on artist data require explicit, scoped permission and are logged.

## Consequences

- Slightly more work per product up front.
- Products become composable for humans too (integrations, automations).
- Gives the Phase 03 agent a consistent surface instead of one-off integrations.
