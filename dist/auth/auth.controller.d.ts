import { AuthService } from './auth.service';
import { CreateUserDto } from '../users/dto/create-user.dto';
import type { IUser } from '../types';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    registr(createUserDto: CreateUserDto): {
        id: number;
        username: string;
        password: string;
    };
    login(user: IUser): {
        access_token: string;
    };
    profile(): string;
}
