import { ArgumentsHost, ExceptionFilter, NotFoundException } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';
export declare const toDevSite: (devUrl: string) => ({ path, originalUrl }: Request, response: Response, next: NextFunction) => void;
export declare function unknownPage({ path }: Request, response: Response, next: NextFunction): void;
export declare class NotFoundFilter implements ExceptionFilter {
    catch(error: NotFoundException, host: ArgumentsHost): void;
}
