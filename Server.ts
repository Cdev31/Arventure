import Express, { Response } from 'express'
import cors from 'cors'
import { config } from './config/ConfigEnv'
import { routerApp } from './routes/IndexRouter'
import { handlerConsoleError, handlerErrorSever, handlerMongoError } from './middleware/ErrorHandler'
import connectDB from './db/ConfigDB';
import './utils/strategy'

const app = Express()
app.use( Express.json() )
app.use( cors( ) )

app.get('/', async (_, res: Response)=>{
    res.status(200).json({
        greeting: 'hello'
    })
})

routerApp( app )
app.use( handlerConsoleError )
app.use( handlerErrorSever )
app.use( handlerMongoError )

const startServer = async ()=>{
    await connectDB()
    app.listen( config.port, ()=>{
        config.env === 'dev' && console.log(`http://locahost:${ config.port }`)
    })
}

startServer()