---
title: AI Tutoring Platform
company: Coffee AI
period: May 2025 – Sep 2025
result: 40% faster platform loading
stack: [Neo4j, LLM, Markdown data pipeline]
order: 1
summary: Rebuilt the data layer of an AI tutor as a knowledge graph, so pages loaded faster and the LLM could reason over connected concepts.
highlights:
  - "Neo4j knowledge-graph schema with concept dependencies as native relationships"
  - "Data pipeline converting database records into structured Markdown"
  - "Graph traversal in place of chains of multi-table joins"
---

## The problem
The platform teaches concepts that depend heavily on each other. Stored in relational tables, every page needed costly multi-table joins, which made loading slow. The LLM also received flat text that lost how concepts were connected.

## What I built
- A **Neo4j knowledge-graph schema** that models concepts and their dependencies as native relationships.
- A **data pipeline** that converts raw database records into structured Markdown, keeping headings and nested lists so the hierarchy survives.

## Key decisions
- **Graph instead of joins.** In Neo4j, relationships are stored directly, so "what does this concept depend on?" becomes a fast traversal instead of a chain of joins.
- **Markdown as the LLM's input.** Plain-text extraction lost the structure; Markdown keeps it in a format LLMs read well.

## Result
- Platform loading time reduced by **40%**.
- The LLM could parse and reason over connected concepts more reliably.
