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
