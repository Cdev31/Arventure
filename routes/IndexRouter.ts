import { Router, Application } from "express";


export function routerApp( app: Application  ){
    const router = Router()
   // creacion de router
    app.use('/api/v1', router )
}