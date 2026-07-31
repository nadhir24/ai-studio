"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreditsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../entities/user.entity");
const credit_ledger_entity_1 = require("../entities/credit-ledger.entity");
const model_cost_entity_1 = require("../entities/model-cost.entity");
let CreditsService = class CreditsService {
    constructor(userRepo, ledgerRepo, modelCostRepo) {
        this.userRepo = userRepo;
        this.ledgerRepo = ledgerRepo;
        this.modelCostRepo = modelCostRepo;
    }
    async getBalance(userId) {
        const user = await this.userRepo.findOne({ where: { id: userId } });
        if (!user)
            throw new common_1.NotFoundException('User not found');
        return user.credits;
    }
    async deduct(userId, amount, description) {
        const user = await this.userRepo.findOne({ where: { id: userId } });
        if (!user)
            throw new common_1.NotFoundException('User not found');
        if (user.credits < amount)
            throw new common_1.BadRequestException('Insufficient credits');
        user.credits -= amount;
        await this.userRepo.save(user);
        const entry = this.ledgerRepo.create({ userId, amount: -amount, type: 'debit', description });
        await this.ledgerRepo.save(entry);
    }
    async addCredits(userId, amount, description) {
        const user = await this.userRepo.findOne({ where: { id: userId } });
        if (!user)
            throw new common_1.NotFoundException('User not found');
        user.credits += amount;
        await this.userRepo.save(user);
        const entry = this.ledgerRepo.create({ userId, amount, type: 'credit', description });
        await this.ledgerRepo.save(entry);
    }
    async getModelCost(modelId) {
        const model = await this.modelCostRepo.findOne({ where: { modelId } });
        return model?.costPerCall || 1.0;
    }
    async seedModelCosts() {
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
    async getLedger(userId) {
        return this.ledgerRepo.find({ where: { userId }, order: { createdAt: 'DESC' }, take: 50 });
    }
};
exports.CreditsService = CreditsService;
exports.CreditsService = CreditsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(credit_ledger_entity_1.CreditLedger)),
    __param(2, (0, typeorm_1.InjectRepository)(model_cost_entity_1.ModelCost)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], CreditsService);
//# sourceMappingURL=credits.service.js.map