import { Controller, Get, Post, Delete, Param, Body, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { GalleryService } from './gallery.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('gallery')
@Controller('gallery')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class GalleryController {
  constructor(private galleryService: GalleryService) {}

  @Post()
  @ApiOperation({ summary: 'Save to gallery' })
  create(@Body() body: any, @Request() req) {
    return this.galleryService.create(req.user.id, body);
  }

  @Get()
  @ApiOperation({ summary: 'List gallery items' })
  findAll(@Request() req) {
    return this.galleryService.findAll(req.user.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete gallery item' })
  remove(@Param('id') id: string, @Request() req) {
    return this.galleryService.remove(id, req.user.id);
  }
}
