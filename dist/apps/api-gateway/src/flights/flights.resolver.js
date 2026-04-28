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
exports.FlightsResolver = void 0;
const graphql_1 = require("@nestjs/graphql");
const common_1 = require("@nestjs/common");
const rxjs_1 = require("rxjs");
const flight_model_1 = require("./flight.model");
let FlightsResolver = class FlightsResolver {
    constructor(client) {
        this.client = client;
    }
    onModuleInit() {
        this.flightsService = this.client.getService('FlightsService');
    }
    searchFlights(departure, arrival, date) {
        return this.flightsService.SearchFlights({
            departure_iata: departure,
            arrival_iata: arrival,
            date
        }).pipe((0, rxjs_1.map)((res) => {
            return (res.flights || []).map((flight) => ({
                flightNumber: flight.flight_number,
                airline: flight.airline,
                departureTime: flight.departure_time,
                arrivalTime: flight.arrival_time,
                status: flight.status,
            }));
        }));
    }
};
exports.FlightsResolver = FlightsResolver;
__decorate([
    (0, graphql_1.Query)(() => [flight_model_1.Flight], { name: 'searchFlights' }),
    __param(0, (0, graphql_1.Args)('departure')),
    __param(1, (0, graphql_1.Args)('arrival')),
    __param(2, (0, graphql_1.Args)('date')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", rxjs_1.Observable)
], FlightsResolver.prototype, "searchFlights", null);
exports.FlightsResolver = FlightsResolver = __decorate([
    (0, graphql_1.Resolver)(() => flight_model_1.Flight),
    __param(0, (0, common_1.Inject)('FLIGHTS_PACKAGE')),
    __metadata("design:paramtypes", [Object])
], FlightsResolver);
//# sourceMappingURL=flights.resolver.js.map