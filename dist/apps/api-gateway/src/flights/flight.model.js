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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Flight = void 0;
const graphql_1 = require("@nestjs/graphql");
let Flight = class Flight {
};
exports.Flight = Flight;
__decorate([
    (0, graphql_1.Field)(() => String, { name: 'flight_number', nullable: true }),
    __metadata("design:type", String)
], Flight.prototype, "flightNumber", void 0);
__decorate([
    (0, graphql_1.Field)(() => String, { nullable: true }),
    __metadata("design:type", String)
], Flight.prototype, "airline", void 0);
__decorate([
    (0, graphql_1.Field)(() => String, { name: 'departure_time', nullable: true }),
    __metadata("design:type", String)
], Flight.prototype, "departureTime", void 0);
__decorate([
    (0, graphql_1.Field)(() => String, { name: 'arrival_time', nullable: true }),
    __metadata("design:type", String)
], Flight.prototype, "arrivalTime", void 0);
__decorate([
    (0, graphql_1.Field)(() => String, { nullable: true }),
    __metadata("design:type", String)
], Flight.prototype, "status", void 0);
exports.Flight = Flight = __decorate([
    (0, graphql_1.ObjectType)()
], Flight);
//# sourceMappingURL=flight.model.js.map