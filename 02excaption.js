/*
* try 块：将可能会抛出异常的代码放在try块中。
* catch 块：用于捕获并处理try块中抛出的异常。
* catch括号里的error参数包含了错误的相关信息，比如错误信息、错误类型等。
* finally 块：无论try块中是否抛出异常，finally块中的代码都会执行。
* 常用于清理资源等操作，例如关闭文件、断开数据库连接等。
* */

//自动抛出异常
// try{
//     let result = 10/0;
//     console.log(result);
// } catch(error){
//     console.log('捕捉到错误',error.message);
// }

// try {
//     let data = JSON.parse('{invalid json');
//     console.log(data);
// } catch (error) {
//     console.log('解析JSON出错:', error.message);
// } finally {
//     console.log('这是finally块，总会执行');
// }

//手动抛出异常
function divide(a,b) {
    if(b === 0){
        throw new Error('除数不能为0')
    }
    return a / b;
}

try{
    let result = divide(10,0);
    console.log(result);
}catch(e){
    console.log('捕捉到自定义错误:',e.message);
}
