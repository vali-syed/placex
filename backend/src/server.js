require('dotenv').config()

const app = require('./app')
const db = require('./config/db.js')

const PORT = 3000

const initializeDbAndServer = async () =>{
    try{
       await db.query('SELECT 1')
       console.log('Postgres server running successfully')

        app.listen(PORT,()=>{
            console.log(`Server is running successfully at port ${PORT}`)
        })
    }catch(e){
        console.log(`DATABASE connection faield : ${e.message}`)
        process.exit(1)
    }
}

initializeDbAndServer()
