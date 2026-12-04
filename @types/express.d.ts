import {TokenPayload} from '../src/aplication/interfaces/TokenPayload';

declare global {
    namespace Express {
        interface Request {
            user?: TokenPayload;
        }
    }
}

export {};