// console.log(__dirname);
// console.log(__filename);

const path = require ('path')

const filePath = '/Users/skills-217/Desktop/NodeJS/app.js';

//  1- path.basename()
console.log(path.basename(filePath));
console.log(path.basename(filePath, '.js'));
