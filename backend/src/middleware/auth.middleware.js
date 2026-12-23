const jwt = require('jsonwebtoken')

const aunthenticateToken = (request,response,next) =>{
    let jwtToken
    const authHeaders = request.headers['authorization']
    if(authHeaders !== undefined){
        jwtToken = authHeaders.split(' ')[1];
    }
    if(jwtToken === undefined){
        response.status(401)
        response.send("Invalid JWT token please login again")
    }else{
        jwt.verify(jwtToken ,JWT_SECRET, (error,payload) => {
            if(error){
                response.status(401)
                response.send("Invalid JWT token please login again")
            }else{
                request.username = payload.username
                next();
            }
        })
    }

}