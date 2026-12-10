import { NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { CommunitiesController } from './communities.controller.js';
import { CommunitiesService } from './communities.service.js';

describe('CommunitiesController', () => {
  let controller: CommunitiesController;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [CommunitiesController],
      providers: [CommunitiesService],
    }).compile();

    controller = moduleRef.get(CommunitiesController);
  });

  it('creates and lists communities, supporting search', () => {
    const created = controller.create({
      name: 'Umoja Residents',
      description: 'Umoja estate community',
      type: 'estate',
    });

    expect(created.id).toBeDefined();
    expect(created.name).toBe('Umoja Residents');
    expect(created.type).toBe('estate');
    expect(created.createdAt).toBeInstanceOf(Date);

    expect(controller.findAll()).toHaveLength(1);
    expect(controller.findAll('umoja')).toHaveLength(1);
    expect(controller.findAll('nonexistent')).toHaveLength(0);
  });

  it('returns a community by id and throws NotFoundException when missing', () => {
    const created = controller.create({
      name: 'Developers Guild',
      description: 'Coding group',
      type: 'other',
    });

    expect(controller.findOne(created.id).name).toBe('Developers Guild');
    expect(() => controller.findOne('missing-id')).toThrow(NotFoundException);
  });
});
