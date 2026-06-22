import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config/dist/config.service";
import { PassportStrategy } from "@nestjs/passport/dist/passport/passport.strategy";
import { ExtractJwt, Strategy } from "passport-jwt";

type Payload = {
    id: number;
    username: string;
    role: string;
}

@Injectable()
export class JWTStrategy extends PassportStrategy(Strategy) {
    constructor(private config: ConfigService) {
        super({
            ignoreExpiration: false, //token punya masa expired
            secretOrKey: config.get<string>("secret_key") || "secret_key", //mendenifisikan secret key dari env
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken() // mengambil token dari header
        })
    }
    async validate(payload: Payload) { // memberikan data identitas user saat token di validasi
        return payload  

    
    }
}