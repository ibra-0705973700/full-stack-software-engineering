# Community Core - Design

## User Stories

- As a resident, I want to join my estate's community so that I can stay informed on local updates.
- As a community member, I want to browse and search communities so that I can find groups relevant to me.
- As a user, I want to view details of a specific community so that I can see what it is about before joining.
- As a user, I want to create a new community so that I can organize neighbors, students, or members.
- As a community admin, I want to manage community details and member roles so that the community stays organized.
- As a community admin, I want to review audit logs and notifications so that important actions are tracked.

## Roles

| Level | Role | Can do |
| --- | --- | --- |
| Admin / Moderator | Admin (Owner / Moderator) | Create and manage communities, assign roles, moderate members/content, view audit logs |
| Regular | Member (Resident / User) | View and search communities, view community details, join communities, receive notifications |

## Entities

### User

- `id`, `email`, `passwordHash`, `displayName`, `role`, `profile` (`bio`, `location`, `skills[]`), `createdAt`

### Community

- `id`, `name`, `description`, `type`, `ownerId`, `createdAt`

### Membership

- `id`, `communityId`, `userId`, `role` (`owner` | `moderator` | `member`), `joinedAt`

### Notification

- `id`, `userId`, `message`, `read`, `createdAt`

### AuditLog

- `id`, `actorId`, `action`, `entityType`, `entityId`, `createdAt`

## API

| Method | URL | Purpose | Who can call it |
| --- | --- | --- | --- |
| GET | `/api/communities` | List communities (supports `?q=` search) | Authenticated users / Members |
| GET | `/api/communities/:id` | Get a single community by ID (404 if missing) | Authenticated users / Members |
| POST | `/api/communities` | Create a new community | Authenticated users / Admins |
