import type { NextFunction, Request, Response } from 'express';
export declare function smallImages(sourceDir: string, cacheDir: string): (request: Request, response: Response, next: NextFunction) => Promise<void>;
