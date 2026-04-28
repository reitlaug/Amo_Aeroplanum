"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TRANSLATION_SERVICE_NAME = exports.TRANSLATION_PACKAGE_NAME = exports.protobufPackage = void 0;
exports.TranslationServiceControllerMethods = TranslationServiceControllerMethods;
const microservices_1 = require("@nestjs/microservices");
exports.protobufPackage = "translation";
exports.TRANSLATION_PACKAGE_NAME = "translation";
function TranslationServiceControllerMethods() {
    return function (constructor) {
        const grpcMethods = ["translate"];
        for (const method of grpcMethods) {
            const descriptor = Reflect.getOwnPropertyDescriptor(constructor.prototype, method);
            (0, microservices_1.GrpcMethod)("TranslationService", method)(constructor.prototype[method], method, descriptor);
        }
        const grpcStreamMethods = [];
        for (const method of grpcStreamMethods) {
            const descriptor = Reflect.getOwnPropertyDescriptor(constructor.prototype, method);
            (0, microservices_1.GrpcStreamMethod)("TranslationService", method)(constructor.prototype[method], method, descriptor);
        }
    };
}
exports.TRANSLATION_SERVICE_NAME = "TranslationService";
//# sourceMappingURL=translation.pb.js.map