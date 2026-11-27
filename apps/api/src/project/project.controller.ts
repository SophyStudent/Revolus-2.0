import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { ProjectService } from './project.service';

@Controller('projects')
export class ProjectController {
    constructor(private readonly projectService: ProjectService) { }

    @Post()
    async createProject(@Body() body: { domain: string, name?: string }) {
        return this.projectService.createProject(body.domain, body.name);
    }

    @Get()
    async getProjects() {
        return this.projectService.getProjects();
    }

    @Get(':id')
    async getProject(@Param('id') id: string) {
        return this.projectService.getProject(id);
    }

    @Delete(':id')
    async deleteProject(@Param('id') id: string) {
        return this.projectService.deleteProject(id);
    }
}
