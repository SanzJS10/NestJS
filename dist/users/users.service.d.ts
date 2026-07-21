import { CreateUserDto } from './dto/create-user.dto';
export declare class UsersService {
    private users;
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
    findOne(id: number): {
        id: number;
        username: string;
        password: string;
    };
    findByUsername(username: string): {
        id: number;
        username: string;
        password: string;
    } | undefined;
}
