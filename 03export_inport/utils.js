//方法一
// export const  PI = 3.14;
//
// export function add(a,b){
//     return a+b;
// }
//
// class MathUtils{
//     static multiply(a, b){
//         return a*b;
//     }
// }
// export {MathUtils};

//方法二
// let PI = 3.14159;
//
// function add(a, b) {
//     return a + b;
// }
//
// exports.PI = PI;
// exports.add = add;

/*
*题目：在 Node.js 环境下，创建两个文件 calculator.js 和 main.js。
* 在 calculator.js 中定义一个函数 subtract，用于计算两个数的差，
* 并使用 module.exports 导出。在 main.js 中通过 require 导入并使用这个函数。
*/

// export function subtract(a,b) {
//     return a - b;
// }

function subtract(a,b) {
    return a - b;
}

module.exports = {
    subtract: subtract,
};