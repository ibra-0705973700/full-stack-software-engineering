import { Injectable, NotFoundException } from '@nestjs/common';

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface Community {
  id: string;
  name: string;
  slug: string;
  description?: string;
  ownerId: string;
  createdAt: string;
}

export interface Membership {
  id: string;
  communityId: string;
  userId: string;
  role: 'owner' | 'moderator' | 'member';
  joinedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  actorId: string;
  action: string;
  entityType: 'User' | 'Community' | 'Membership' | 'Notification' | 'AuditLog';
  entityId: string;
  createdAt: string;
}

export interface CreateCommunityInput {
  name: string;
  slug?: string;
  description?: string;
  ownerId?: string;
}

@Injectable()
export class CommunitiesService {
  private readonly users: User[] = [
    {
      id: 'usr_1',
      name: 'Ibrahim Dahir',
      email: 'ibrahim@example.com',
      createdAt: new Date().toISOString(),
    },
  ];

  private readonly communities: Community[] = [
    {
      id: 'com_1',
      name: 'Engineering Cohort',
      slug: 'engineering-cohort',
      description: 'Full-stack engineering study and build group',
      ownerId: 'usr_1',
      createdAt: new Date().toISOString(),
    },
  ];

  private readonly memberships: Membership[] = [
    {
      id: 'mem_1',
      communityId: 'com_1',
      userId: 'usr_1',
      role: 'owner',
      joinedAt: new Date().toISOString(),
    },
  ];

  private readonly notifications: Notification[] = [];
  private readonly auditLogs: AuditLog[] = [];
  private seq = 2;

  findAll(search?: string): Community[] {
    const query = search?.trim().toLowerCase();
    if (!query) {
      return this.communities;
    }
    return this.communities.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.slug.toLowerCase().includes(query) ||
        (c.description && c.description.toLowerCase().includes(query)),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((c) => c.id === id);
    if (!community) {
      throw new NotFoundException(`Community "${id}" not found`);
    }
    return community;
  }

  create(input: CreateCommunityInput): Community {
    const now = new Date().toISOString();
    const id = `com_${this.seq++}`;
    const ownerId = input.ownerId ?? this.users[0].id;
    const slug =
      input.slug?.trim().toLowerCase() ||
      input.name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

    const community: Community = {
      id,
      name: input.name.trim(),
      slug,
      description: input.description?.trim(),
      ownerId,
      createdAt: now,
    };

    this.communities.push(community);

    this.memberships.push({
      id: `mem_${this.seq++}`,
      communityId: id,
      userId: ownerId,
      role: 'owner',
      joinedAt: now,
    });

    this.notifications.push({
      id: `ntf_${this.seq++}`,
      userId: ownerId,
      message: `Created community "${community.name}"`,
      read: false,
      createdAt: now,
    });

    this.auditLogs.push({
      id: `aud_${this.seq++}`,
      actorId: ownerId,
      action: 'COMMUNITY_CREATED',
      entityType: 'Community',
      entityId: id,
      createdAt: now,
    });

    return community;
  }
}
