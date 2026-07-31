import { User } from './user.entity';
export declare class CreditLedger {
    id: string;
    userId: string;
    user: User;
    amount: number;
    type: string;
    description: string;
    createdAt: Date;
}
