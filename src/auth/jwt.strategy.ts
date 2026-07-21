import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { IUser } from '../types';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // иши в заголовке Jwt
      ignoreExpiration: false, // Проверяет срок действия токена.
      secretOrKey: 'secret', // Это ключ, которым подписывается JWT
    });
  }
  validate(payload: IUser) {
    return { userId: payload.id, username: payload.username };
  }
}
