//使用var声明变量，全局作用域
var message1 = 'hello var';
//使用let声明变量，块级作用域
let message2 = 'hello let';
//使用const声明常量，不可修改
message1 = 'hello liu';
message2 = 'hello gong';

//创建一个对象
// let person = {
//     name:'bob',
//     age:30
// };
//创建一个数组
let number = [1,2,3,4,5]

//函数声明
function addNumber(a,b){
    return a + b;
}
//函数表达式
let sumNumber = function(num1,num2){
    return num1 - num2;
}

// let result1 = addNumber(1,2)
// let result2 = sumNumber(1,2)
//console.log(result1, result2);

function greet(name){
    return `Hello,${name}!`;//${中间可嵌入变量}
}
// let greeting = greet("chengyu");
//console.log(greeting);

//允许给参数设定默认值，当调用时未传参数时，使用给定的默认值
function power(base,pingfang = 2){
    return Math.pow(base,pingfang);
}

// let num1 = power(3);
// let num2 = power(3,4);
// console.log(num1,num2);

//函数作用域，let声明的变量在出函数之后无法访问
function innerFunction() {
    let localVar = 'Inside function';
    console.log(localVar);
}
// console.log(localVar); // 报错，localVar未定义

//闭包:闭包是指有权访问另一个函数作用域中变量的函数。
// 这就好比一个 “小机器” 生产出了一个 “智能小助手”，
// 这个 “智能小助手” 不仅能使用自己内部的工具，
// 还能使用生产它的那个 “小机器” 内部的工具。
function outerFunction() {
    let outerVar = 'i am outer'
    function innerFunction() {
        return outerVar;
    }
    return innerFunction;
}
// let closure = outerFunction();
// let result = closure();
// console.log(closure);
// console.log(result);

function counter() {
    let count = 0;
    return {
        increment: function () {
            count++;
            return count;
        },
        getCount: function () {
            return count;
        }
    };
}

//let myCounter = counter();
// console.log(myCounter.increment());
// console.log(myCounter.getCount());

// let person = {
//     name:'liu',
//     age:18,
//     sayHello:function(){
//         console.log(`Hello,i am ${this.name}!`);
//     }
// };
// let p1 = person;
// p1.sayHello()


//创建类的两种方式
function Person(name,age){
    this.name=name;
    this.age=age;
    this.sayHello = function(){
        console.log(`HELLO,I AM ${this.name}`);
    };
}

let liu = new Person('liu',21);
// console.log(liu.name,liu.age);
liu.gender = 'male';
// console.log(liu.gender);
delete liu.gender
// console.log(liu.gender);

// for(let key in liu){
//     console.log(`${key}:${liu[key]}`);
// }
// console.log(Object.keys(liu));
// console.log(Object.values(liu));
// console.log(Object.entries(liu));


class human{
    //构造函数，初始化对象属性
    constructor(name,age=18){
        this.name = name;
        this.age = age;
    }
    //类的方法
    sayHello(){
        console.log(`${this.name}说你好呀！`);
    }
    eat(){
        console.log(`${this.name}开吃`)
    }

}

let Alice = new human('Alice');
console.log(Alice.age);
Alice.sayHello();
Alice.eat();

