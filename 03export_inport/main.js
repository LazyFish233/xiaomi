//方法一
// import {PI,add,MathUtils} from "./utils.js";
//
// console.log(PI);
// let sum = add(11,2);
// console.log(sum);
// let product = MathUtils.multiply(4,6);
// console.log(product);

//方法二
// let utils = require('./utils.js');
//
// console.log(utils.PI);
// let sum = utils.add(3, 5);
// console.log(sum);


/*
*题目：在 Node.js 环境下，创建两个文件 calculator.js 和 main.js。
* 在 calculator.js 中定义一个函数 subtract，用于计算两个数的差，
* 并使用 module.exports 导出。在 main.js 中通过 require 导入并使用这个函数。
*/

// import {subtract} from "./utils.js";
// let result1 = subtract(15,8)
// console.log(result1)

const calculator = require('./utils.js')
let result1 = calculator.subtract(46,45)
console.log(result1)