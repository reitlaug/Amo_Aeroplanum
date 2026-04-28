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
exports.FlightsController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const flight_entity_1 = require("./flight.entity");
let FlightsController = class FlightsController {
    constructor(flightsRepository) {
        this.flightsRepository = flightsRepository;
    }
    async searchFlights(data) {
        console.log(`✈️  Recherche de vols pour : ${data.departure_iata} -> ${data.arrival_iata} le ${data.date}`);
        const mockFlight = this.flightsRepository.create({
            flightNumber: 'AF1234',
            airline: 'Air France',
            departureTime: '10:00',
            arrivalTime: '12:00',
            status: 'scheduled'
        });
        await this.flightsRepository.save(mockFlight);
        console.log('💾 Vol sauvegardé en base de données.');
        return {
            flights: [
                {
                    flight_number: mockFlight.flightNumber,
                    airline: mockFlight.airline,
                    departure_time: mockFlight.departureTime,
                    arrival_time: mockFlight.arrivalTime,
                    status: mockFlight.status
                }
            ]
        };
    }
};
exports.FlightsController = FlightsController;
__decorate([
    (0, microservices_1.GrpcMethod)('FlightsService', 'SearchFlights'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], FlightsController.prototype, "searchFlights", null);
exports.FlightsController = FlightsController = __decorate([
    (0, common_1.Controller)(),
    __param(0, (0, typeorm_1.InjectRepository)(flight_entity_1.FlightEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], FlightsController);
//# sourceMappingURL=flights.controller.js.map