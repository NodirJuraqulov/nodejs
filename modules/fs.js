// const fs = require('fs');    // fs - file system;
// const { data } = require('jquery');
// const path = require('path')

// // fs.mkdir(path.join(__dirname, 'templates'), err => {   // fayl yaratib beradi;
// //     if (err) throw new Error()

// //     console.log('Folder was created successfully');
// // })

// fs.writeFile(path.join(__dirname, 'templates', 'index.html'), 'Create new course NodeJS', err => {  // fayl ichiga data yozib beradi;
//     if (err) throw new Error()

//     console.log('File was created successfully');

//     fs.appendFile(path.join(__dirname, 'templates', 'index.html'), ' and microservice projects', err => {   // + data;
//         if (err) throw new Error()

//         console.log('File was changed successfully');
//     })
// })

// fs.readFile(path.join(__dirname, 'templates', 'index.html'), (err, data) => {   // fayl ichidagi datani o'qish;
//     if (err) throw new Error()

//     // console.log(data);
//     console.log(Buffer.from(data).toString());
// })

