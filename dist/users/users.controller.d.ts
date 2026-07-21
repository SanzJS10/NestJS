import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(createUserDto: CreateUserDto): {
        username: string;
        password: string;
        id: number;
    };
    findAll(): {
        id: number;
        username: string;
        password: string;
    }[];
    findOne(id: string): {
        id: number;
        username: string;
        password: string;
    };
}
