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






// const { log } = require('console');
const http = require('http')
const fs = require('fs')
const path = require('path')

const server = http.createServer((req, res) => {
    // request - serverga so'rov;
    // response - server javobi;

    // console.log(request.url);

    // response.write('Hello World!')
    // response.end()


    if (req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })  // HTML ekanini aytyapmiz

        if (req.url === '/') {
            fs.readFile(path.join(__dirname, 'templates', 'index.html'), 'utf-8', (err, conten) => {
                if (err) throw err
                res.end(conten)
            })
        } else if (req.url === '/about') {
            fs.readFile(path.join(__dirname, 'templates', 'about.html'), 'utf-8', (err, conten) => {
                if (err) throw err
                res.end(conten)
            })
        } else if (req.url === '/contact') {
            fs.readFile(path.join(__dirname, 'templates', 'contact.html'), 'utf-8', (err, conten) => {
                if (err) throw err
                res.end(conten)
            })
        }
    } else if (req.method = 'POST') {
        const email = []

        req.on('data', data => {
            email.push(Buffer.from(data))
        })

        req.on('end', () => {
            const message = email.toString().split('=')[1]
            res.end(`Email successfully added: ${message}`)
        })
    }
})

server.listen(3000, () => {
    console.log('Server has been started on port: 3000');
})