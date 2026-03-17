//继承与多态
class Animal{
    constructor(name){
        this.name = name;
    }
    speak(){
        console.log(`${this.name}叫！！！`)
    }
}

class Dog extends Animal{
    constructor(name,breed) {
        super(name);
        this.breed = breed;
    }
    speak() {
        console.log(`${this.name}小狗小狗叫叫叫！！！`)
    }
}

// let myDog = new Dog('BOB');
// myDog.speak();

//封装（通过闭包实现）
let Person = (function (){
    let privateData = new WeakMap();
    function Person(name){
        privateData.set(this,{
            name:name,
            secret:'这是一个秘密'
        });
    }
    Person.prototype.getName = function(){
        return privateData.get(this).name;
    }
    Person.prototype.getSecret = function(){
        return privateData.get(this).secret;
    }
    return Person;
})();

let alice = new Person('Alice');
console.log(alice.getName());
console.log(alice.getSecret());



