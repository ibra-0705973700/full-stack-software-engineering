import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { CommunitiesService } from './communities.service.js';
import type { CommunityType, CreateCommunityInput } from './communities.service.js';

@Controller('api/communities')
export class CommunitiesController {
  constructor(private readonly communitiesService: CommunitiesService) {}

  @Get()
  findAll(@Query('q') q?: string, @Query('search') search?: string) {
    return this.communitiesService.findAll(q ?? search);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.communitiesService.findOne(id);
  }

  @Post()
  create(
    @Body() body: { name: string; description: string; type: CommunityType } & CreateCommunityInput,
  ) {
    return this.communitiesService.create(body);
  }
}
