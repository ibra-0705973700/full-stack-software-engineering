# Week 1 Architecture & Domain Design

## Layout
- `docs/design.md` — System overview, core entities, and API contract
- `apps/api` — NestJS backend application (`src/core/communities` for community management)

## Core Entities
- **User**: `id`, `name`, `email`, `createdAt`
- **Community**: `id`, `name`, `slug`, `description`, `ownerId`, `createdAt`
- **Membership**: `id`, `communityId`, `userId`, `role` (`owner` | `moderator` | `member`), `joinedAt`
- **Notification**: `id`, `userId`, `message`, `read`, `createdAt`
- **AuditLog**: `id`, `actorId`, `action`, `entityType`, `entityId`, `createdAt`

## REST API Endpoints (`CommunitiesModule`)
- `GET /communities` — List communities and filter by optional `?q=` search query (matches `name`, `slug`, or `description`)
- `GET /communities/:id` — Fetch a single community by ID (returns `404` if not found)
- `POST /communities` — Create a new community with in-memory storage and initial owner membership/audit state
