import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { CreditsService } from './credits.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('credits')
@Controller('credits')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class CreditsController {
  constructor(private creditsService: CreditsService) {}

  @Get('balance')
  @ApiOperation({ summary: 'Get credit balance' })
  getBalance(@Request() req) {
    return this.creditsService.getBalance(req.user.id);
  }

  @Post('topup')
  @ApiOperation({ summary: 'Top up credits (admin/manual)' })
  topup(@Body() body: { amount: number; description?: string }, @Request() req) {
    return this.creditsService.addCredits(req.user.id, body.amount, body.description || 'Top up');
  }

  @Get('ledger')
  @ApiOperation({ summary: 'Get credit ledger' })
  getLedger(@Request() req) {
    return this.creditsService.getLedger(req.user.id);
  }

  @Post('seed-models')
  @ApiOperation({ summary: 'Seed model costs' })
  seedModels() {
    return this.creditsService.seedModelCosts();
  }
}
