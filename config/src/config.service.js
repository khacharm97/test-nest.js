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
exports.ConfigService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
let ConfigService = class ConfigService {
    constructor(nestConfigService) {
        this.nestConfigService = nestConfigService;
        this.config = {
            port: this.nestConfigService.get('PORT', 3000),
            nodeEnv: this.nestConfigService.get('NODE_ENV', 'development'),
            mongo: {
                uri: this.nestConfigService.get('MONGO_URI', 'mongodb://localhost:27017/test-nestjs'),
            },
            tcp: {
                auth: {
                    host: this.nestConfigService.get('TCP_AUTH_HOST', 'localhost'),
                    port: this.nestConfigService.get('TCP_AUTH_PORT', 3001),
                },
            },
            jwt: {
                secret: this.nestConfigService.get('JWT_SECRET', 'your-secret-key-change-in-production'),
                expiresIn: this.nestConfigService.get('JWT_EXPIRES_IN', '1d'),
            },
        };
    }
    get() {
        return this.config;
    }
    getPort() {
        return this.config.port;
    }
    getNodeEnv() {
        return this.config.nodeEnv;
    }
    getMongoUri() {
        return this.config.mongo.uri;
    }
    getTcpAuthHost() {
        return this.config.tcp.auth.host;
    }
    getTcpAuthPort() {
        return this.config.tcp.auth.port;
    }
    getJwtSecret() {
        return this.config.jwt.secret;
    }
    getJwtExpiresIn() {
        return this.config.jwt.expiresIn;
    }
};
exports.ConfigService = ConfigService;
exports.ConfigService = ConfigService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], ConfigService);
//# sourceMappingURL=config.service.js.map