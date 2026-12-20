import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

export type CommunityType = 'estate' | 'school' | 'cooperative' | 'other';

export interface Community {
  id: string;
  name: string;
  description: string;
  type: CommunityType;
  createdAt: Date;
}

export interface CreateCommunityInput {
  name: string;
  description: string;
  type: CommunityType;
}

const VALID_TYPES: CommunityType[] = ['estate', 'school', 'cooperative', 'other'];

@Injectable()
export class CommunitiesService {
  private readonly communities: Community[] = [];

  findAll(search?: string): Community[] {
    const term = search?.trim().toLowerCase();
    if (!term) {
      return this.communities;
    }
    return this.communities.filter(
      (c) =>
        c.name.toLowerCase().includes(term) ||
        c.description.toLowerCase().includes(term) ||
        c.type.toLowerCase().includes(term),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((c) => c.id === id);
    if (!community) {
      throw new NotFoundException(`Community ${id} not found`);
    }
    return community;
  }

  create(input: CreateCommunityInput): Community {
    const name = input?.name?.trim();
    const description = input?.description?.trim();
    const type = input?.type;

    if (!name) {
      throw new BadRequestException('name is required');
    }
    if (!description) {
      throw new BadRequestException('description is required');
    }
    if (!type || !VALID_TYPES.includes(type)) {
      throw new BadRequestException(`type must be one of: ${VALID_TYPES.join(', ')}`);
    }

    const community: Community = {
      id: randomUUID(),
      name,
      description,
      type,
      createdAt: new Date(),
    };

    this.communities.push(community);
    return community;
  }
}
