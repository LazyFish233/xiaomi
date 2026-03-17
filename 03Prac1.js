/*
* 题目：编写一个函数 filterAndSquare，它接受一个数字数组作为参数。
* 首先过滤出数组中的偶数，然后将这些偶数平方，最后返回新的数组。
*/
function filterAndSquare(arr){
    let filterArr = [];
    let resultArr = [];

    //过滤偶数
    for(let i = 0; i < arr.length; i++){
        if(arr[i] % 2 === 0){
            filterArr.push(arr[i]);
        }
    }

    //将过滤后的数平方
    for(let j = 0;j<filterArr.length;j++){
        resultArr.push(filterArr[j] * filterArr[j]);
    }
    return resultArr;
}

// function filterAndSquare(arr) {
//     return arr.filter(num => num % 2 === 0).map(num => num * num);
// }

// let arr1 = [1,2,3,4,5]
// let result = filterAndSquare(arr1);
// console.log(result);


/*
* 题目：编写一个函数 divideNumbers，它接受两个数字作为参数，执行除法操作。
* 如果除数为零，捕获异常并返回错误信息，否则返回除法结果。
*/


function divideNumbers(num1, num2){
    try{
        if(num2 === 0){
            throw new Error('除数不能为0');
        }
        return num1 / num2;
    }catch(err){
        return err.message;
    }
}

let result2 = divideNumbers(8,4);
let result3 = divideNumbers(3,0);
// console.log(result2);
// console.log(result3);


/*
* 题目：使用 ES6 类定义一个 Rectangle 类，它有 width 和 height 属性，
* 以及一个 getArea 方法用于计算矩形的面积。创建一个 Rectangle 类的实例，
* 并调用 getArea 方法输出面积。
*/

class Rectangle{
    constructor(width,height){
        this.width = width;
        this.height = height;
    }
    getArea(){
        return this.width * this.height;
    }
}

let R1 = new Rectangle(4,5);
let resultArea = R1.getArea();
console.log(resultArea);

