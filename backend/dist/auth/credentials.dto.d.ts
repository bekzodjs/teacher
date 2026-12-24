export declare const MIN_PASSWORD = 8;
export declare const cleanLogin: (login: string) => string;
export declare class LoginDto {
    login: string;
    password: string;
}
export declare class SetUpDto extends LoginDto {
    password: string;
}
