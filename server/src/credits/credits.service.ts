import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { CreditLedger } from '../entities/credit-ledger.entity';
import { ModelCost } from '../entities/model-cost.entity';

@Injectable()
export class CreditsService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
    @InjectRepository(CreditLedger)
    private ledgerRepo: Repository<CreditLedger>,
    @InjectRepository(ModelCost)
    private modelCostRepo: Repository<ModelCost>,
  ) {}

  async getBalance(userId: string): Promise<number> {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');
    return user.credits;
  }

  async deduct(userId: string, amount: number, description: string): Promise<void> {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');
    if (user.credits < amount) throw new BadRequestException('Insufficient credits');

    user.credits -= amount;
    await this.userRepo.save(user);

    const entry = this.ledgerRepo.create({ userId, amount: -amount, type: 'debit', description });
    await this.ledgerRepo.save(entry);
  }

  async addCredits(userId: string, amount: number, description: string): Promise<void> {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');

    user.credits += amount;
    await this.userRepo.save(user);

    const entry = this.ledgerRepo.create({ userId, amount, type: 'credit', description });
    await this.ledgerRepo.save(entry);
  }

  async getModelCost(modelId: string): Promise<number> {
    const model = await this.modelCostRepo.findOne({ where: { modelId } });
    return model?.costPerCall || 1.0; // default 1 credit
  }

  async seedModelCosts(): Promise<void> {
    const defaults = [
      { modelId: 'nano-banana', name: 'Nano Banana', costPerCall: 1 },
      { modelId: 'gpt-image', name: 'GPT Image', costPerCall: 2 },
      { modelId: 'seedream', name: 'Seedream', costPerCall: 1.5 },
      { modelId: 'veo3', name: 'Veo3', costPerCall: 5 },
      { modelId: 'kling', name: 'Kling', costPerCall: 4 },
    ];

    for (const m of defaults) {
      const existing = await this.modelCostRepo.findOne({ where: { modelId: m.modelId } });
      if (!existing) {
        await this.modelCostRepo.save(this.modelCostRepo.create(m));
      }
    }
  }

  async getLedger(userId: string): Promise<CreditLedger[]> {
    return this.ledgerRepo.find({ where: { userId }, order: { createdAt: 'DESC' }, take: 50 });
  }
}
