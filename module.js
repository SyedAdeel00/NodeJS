// built-in modules 
const os = require('os');
console.log("OS platform", os.platform());
console.log("OS Architecture", os.arch());
console.log("OS Release", os.release());
console.log("OS Total Memory", os.totalmem());
console.log("OS Free Memory", os.freemem());
console.log("OS CPU Info", os.cpus());
console.log("OS Network Interfaces", os.networkInterfaces());
console.log("OS Uptime", os.uptime());
// console.log("OS Hostoname", os.hostname());

// Local Modules
const add = require('./math.js');
console.log("Addition of 2 and 3 is", add(2,3));

//  Third Party Modules

  const chalk = require('chalk');
  console.log(chalk.green("Hello world in green"));
  console.log(chalk.blue("hello world in blue "));


//  core modules fs ( File system )
// it is a built-in modeules which helps to read and files in node js 

const fs = require('fs');

//  *** READING FILES ***

// ** async function for reading files **
//  fs.readFile('content.txt', 'utf8', (err, data) => {
//   if(err){
//     console.log("Error reading file: ", err);
//   }

//   console.log("File content: ", data);
  
//  })

// ** sync function for reading file **
// const data = fs.readFileSync('content.txt', 'utf8');
// console.log("File Content: ", data );

// *** WRITING FILES ***

// fs.writeFile('newFile.txt', "This is a new file created from fs module", (err) => {
//   if(err){
//     console.log("Error writing file: ", err)
//   }
//   console.log("Successfully written to new file ");
// })

//  append file content to existing file
// fs.appendFile('newFile.txt',"\n Appending to existing file", (err) => {
//   if(err){
//     console.log("Error Appending to file: ", err);
//   }
//   console.log("Successfully appended to existing file");
// })

//  delete file
// fs.unlink('newFile.txt', (err) => {
//   if(err){
//     console.log("Error deleting the file: ", err);
//   }
//   console.log("Successfully deleted the file")
// })

// renaming a file 
// fs.rename('content.txt', 'content-renamed.txt', (err) => {
//   if(err){
//     console.log("error renaming the file: ", err);
//   }
//   console.log("File renamed successfully");
// })