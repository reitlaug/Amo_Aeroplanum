"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const microservices_1 = require("@nestjs/microservices");
const app_module_1 = require("./app.module");
const path_1 = require("path");
async function bootstrap() {
    const app = await core_1.NestFactory.createMicroservice(app_module_1.AppModule, {
        transport: microservices_1.Transport.GRPC,
        options: {
            package: 'models',
            protoPath: (0, path_1.join)(process.cwd(), 'libs/proto/models.proto'),
            url: process.env.MODELS_URL || 'localhost:50051',
        },
    });
    await app.listen();
    console.log('✈️  Service Modèles (gRPC) écoute sur localhost:50051');
}
bootstrap();
//# sourceMappingURL=main.js.map