"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const express = require("express");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    app.enableCors();
    await app.listen(3000);
    console.log(`🚀 API Gateway lancée sur : http://localhost:3000/graphql`);
}
bootstrap();
//# sourceMappingURL=main.js.map