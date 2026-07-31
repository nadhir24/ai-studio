"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const auth_module_1 = require("./auth/auth.module");
const kie_module_1 = require("./kie/kie.module");
const pipeline_module_1 = require("./pipeline/pipeline.module");
const webhook_module_1 = require("./webhook/webhook.module");
const projects_module_1 = require("./projects/projects.module");
const gallery_module_1 = require("./gallery/gallery.module");
const credits_module_1 = require("./credits/credits.module");
const user_entity_1 = require("./entities/user.entity");
const project_entity_1 = require("./entities/project.entity");
const task_entity_1 = require("./entities/task.entity");
const gallery_item_entity_1 = require("./entities/gallery-item.entity");
const credit_ledger_entity_1 = require("./entities/credit-ledger.entity");
const model_cost_entity_1 = require("./entities/model-cost.entity");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: '.env',
            }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (config) => ({
                    type: 'postgres',
                    url: config.get('DATABASE_URL'),
                    entities: [user_entity_1.User, project_entity_1.Project, task_entity_1.Task, gallery_item_entity_1.GalleryItem, credit_ledger_entity_1.CreditLedger, model_cost_entity_1.ModelCost],
                    synchronize: true,
                    logging: false,
                }),
            }),
            auth_module_1.AuthModule,
            kie_module_1.KieModule,
            pipeline_module_1.PipelineModule,
            webhook_module_1.WebhookModule,
            projects_module_1.ProjectsModule,
            gallery_module_1.GalleryModule,
            credits_module_1.CreditsModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map