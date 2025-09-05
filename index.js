// console.log("Hello World!")

// const logger = () => console.log('Hello logger')
// logger()


// console.log("Hello", __dirname)      // Papkagacha bo'lgan masofa

// console.log("Salom", __filename)     // Papkani o'zigacha bo'lgan masofa




// const userData = require("./user")
// console.log(userData.user);
// userData.userLogger()

// const carData = require("./car")
// console.log(carData.car.name);
// carData.carLogger()






const { log } = require('console');
const http = require('http')

const server = http.createServer((request, response) => {
    // request - serverga so'rov;
    // response - server javobi;
    
    console.log(request.url);

    response.write('<h1>Hello World!</h1>')
    response.end()
})

server.listen(3000, () => {
    console.log('Server has been started on port: 3000');
})