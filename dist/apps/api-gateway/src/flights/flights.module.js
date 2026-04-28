"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FlightsModule = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const path_1 = require("path");
const flights_resolver_1 = require("./flights.resolver");
let FlightsModule = class FlightsModule {
};
exports.FlightsModule = FlightsModule;
exports.FlightsModule = FlightsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            microservices_1.ClientsModule.register([
                {
                    name: 'FLIGHTS_PACKAGE',
                    transport: microservices_1.Transport.GRPC,
                    options: {
                        package: 'flights',
                        protoPath: (0, path_1.join)(process.cwd(), 'libs/proto/flights.proto'),
                        url: 'localhost:50052',
                    },
                },
            ]),
        ],
        providers: [flights_resolver_1.FlightsResolver],
    })
], FlightsModule);
//# sourceMappingURL=flights.module.js.map