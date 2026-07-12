import { Strategy } from 'passport-local'

import { validatePassword } from '../HashPassword'
import { UserServices } from '../../services/UserService'

const service = new UserServices()


export const localStrategy = new Strategy({
    usernameField: 'email',
    passwordField: 'password'
}, async ( email, password, done )=>{
    
    try {
        const user = await service.findByEmail(email)

        if( user == null ) done(null, false)
        
        if( user !== null ){
            
            const isPassword =  validatePassword(password, user.password)

            if( isPassword !== true )  done(null, false)

            done( null, user )
        }

    } catch (error) {
        done(error,false)
    }
})