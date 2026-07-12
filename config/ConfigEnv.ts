import 'dotenv/config'
import { IConfig } from "./ConfigInterface";
import { validationEnv } from "./ValidationEnv";




export const config: IConfig = {
    env: process.env.ENV || 'dev',
    port: parseInt(process.env.PORT || '3000', 10),
    dbUrl: process.env.DB_URL || 'mongodb://127.0.0.1:27017/arventure',
    jwtSecret: process.env.JWT_SECRET || 'dev-secret'
}

validationEnv( config )