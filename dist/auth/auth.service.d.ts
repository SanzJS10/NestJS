import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { IUser } from '../types';
export declare class AuthService {
    private readonly usersService;
    private readonly jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    validate(username: string, password: string): {
        id: number;
        username: string;
        password: string;
    };
    login(user: IUser): {
        access_token: string;
    };
}
