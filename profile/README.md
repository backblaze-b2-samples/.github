# Build with Backblaze B2

Practical starter kits, reference apps, and Labs experiments for building with [Backblaze B2 Cloud Storage](https://www.backblaze.com/cloud-storage).

> **Not sure where to start?** [Browse the curated B2 Samples catalog](https://backblaze-b2-samples.github.io/.github/) to find examples by workflow, including data lakehouse, AI, media, resilience, and integrations.

[Browse the catalog](https://backblaze-b2-samples.github.io/.github/) · [Get started with B2](https://www.backblaze.com/docs) · [Browse every repository](https://github.com/backblaze-b2-samples?tab=repositories) · [B2 S3-Compatible API](https://www.backblaze.com/docs/cloud-storage-s3-compatible-api)

## Start here

| Your goal | Recommended starting point | What you get |
| --- | --- | --- |
| Build a full-stack, file-backed app | [Vibe Coding Starter Kit](https://github.com/backblaze-b2-samples/vibe-coding-starter-kit) | A production-minded TypeScript + Python foundation with uploads, file browsing, and B2 already integrated. |
| Build an AI knowledge base | [Agentic RAG Vector Starter Kit](https://github.com/backblaze-b2-samples/agentic-rag-vector-starter-kit) | Document ingestion, semantic search, grounded chat, citations, and B2-backed storage. |
| Upload directly from a web app | [B2 Browser Upload](https://github.com/backblaze-b2-samples/b2-browser-upload) | Focused examples using both the B2 Native and S3-Compatible APIs. |
| Learn the S3-Compatible API with Python | [B2 Python S3 Sample](https://github.com/backblaze-b2-samples/b2-python-s3-sample) | A small, approachable B2 quick-start application built with boto3. |
| Add B2 tools to an AI workflow | [B2 MCP Server](https://github.com/backblaze-b2-samples/b2-mcp-server) | Tools for working with B2's Native, S3-Compatible, Partner, and Backup APIs. |

## Explore by workflow

- **AI and data:** [RAG](https://github.com/backblaze-b2-samples/agentic-rag-vector-starter-kit), [query data in place with DuckDB](https://github.com/backblaze-b2-samples/duckdb-query-in-place), and [AI/data notebooks](https://github.com/backblaze-b2-samples/notebooks).
- **Media and computer vision:** [browser-based video object detection](https://github.com/backblaze-b2-samples/b2-transformers-video-object-detection), [video archival](https://github.com/backblaze-b2-samples/yt-dlp-vod-archiver), and [media restoration](https://github.com/backblaze-b2-samples/deoldify-archive-colorizer).
- **Backup and resilience:** [OpenClaw B2 Backup](https://github.com/backblaze-b2-samples/openclaw-b2-sync-backup) and [private-bucket access with Cloudflare Workers](https://github.com/backblaze-b2-samples/cloudflare-b2).
- **Framework and platform integrations:** [Django storage examples](https://github.com/backblaze-b2-samples/django-storages-backblaze-b2), [Kubernetes CSI](https://github.com/backblaze-b2-samples/b2-integration-mountpoint-csi), and [B2 event routing](https://github.com/backblaze-b2-samples/b2-event-broker).

## What to expect

This organization contains two kinds of projects:

- **Starter kits and reference apps** are designed to be read, adapted, and used as a foundation for your own B2 integration.
- **Labs experiments** explore a specific workflow or technology. They are useful working examples, but may evolve quickly and are not a substitute for production architecture or formal product support.

Check each repository's README for prerequisites, security considerations, and its current maintenance status before adopting it.

## Work with us

Have a bug report, a documentation improvement, or a B2 workflow you would like to see demonstrated?

1. Start with the README in the most relevant repository.
2. Open an issue there with a clear use case, expected outcome, and a minimal reproduction when applicable.
3. For B2 account, billing, or production product support, use [Backblaze Support](https://help.backblaze.com/hc/en-us) rather than an example repository issue.

We welcome practical feedback from developers, customers, partners, and the open-source community. The most useful requests explain the real workflow you are trying to build, not just the technology involved.

> **Planning for storage at scale?** If you are a customer with large-scale storage needs, [contact Backblaze Sales](https://www.backblaze.com/contact-sales/cloud-storage) to work with a Solutions Engineer on your architecture, integration, and pricing.

## Building responsibly

Examples should never be copied blindly into production. Use least-privilege application keys, keep credentials out of source control, review access policies and lifecycle settings, and validate your integration against the [official B2 documentation](https://www.backblaze.com/docs).

---

Backblaze B2 is S3 compatible object storage built for developers, data, media, and AI workloads.
