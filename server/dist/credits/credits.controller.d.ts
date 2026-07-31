import { CreditsService } from './credits.service';
export declare class CreditsController {
    private creditsService;
    constructor(creditsService: CreditsService);
    getBalance(req: any): Promise<number>;
    topup(body: {
        amount: number;
        description?: string;
    }, req: any): Promise<void>;
    getLedger(req: any): Promise<import("../entities/credit-ledger.entity").CreditLedger[]>;
    seedModels(): Promise<void>;
}
