import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { CreditLedger } from '../entities/credit-ledger.entity';
import { ModelCost } from '../entities/model-cost.entity';
export declare class CreditsService {
    private userRepo;
    private ledgerRepo;
    private modelCostRepo;
    constructor(userRepo: Repository<User>, ledgerRepo: Repository<CreditLedger>, modelCostRepo: Repository<ModelCost>);
    getBalance(userId: string): Promise<number>;
    deduct(userId: string, amount: number, description: string): Promise<void>;
    addCredits(userId: string, amount: number, description: string): Promise<void>;
    getModelCost(modelId: string): Promise<number>;
    seedModelCosts(): Promise<void>;
    getLedger(userId: string): Promise<CreditLedger[]>;
}
