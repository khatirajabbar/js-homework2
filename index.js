// task1 Bir class yaradirsiz ve o classin icerisinde plus, minus, multiply, divide functionlari olur.
// var result = new CustomMatch(50).plus(6).minus(30).multiply(3).divide(2)
// resultin neticesi bu yazilisa gore 50+6-30*3/2 mentiqi ile (riyazi prinsibi unudun,vurma bolme onceliyine ehtiyac yoxdu) 39 olmalidi
 class CustomMatch {
    constructor(number) {
        this.result = number;
    }

    plus(number) {
        this.result = this.result + number;
        return this;
    }

    minus(number) {
        this.result = this.result - number;
        return this;
    }

    multiply(number) {
        this.result = this.result * number;
        return this;
    }

    divide(number) {
        this.result = this.result / number;
        return this;
    }
}

var result = new CustomMatch(50).plus(6).minus(30).multiply(3).divide(2);
console.log(result.result); 
//task 2 Ededlerden ibaret bir array verilir. Hemin arrayi boyukden ededden kiciye  dogru sort elemek.
console.log("Ededlerden ibaret bir array verilir. Hemin arrayi boyukden ededden kiciye  dogru sort elemek [3,1,8,2,5");
let numbers = [3, 1, 8, 2, 5];

numbers.sort(function(a, b) {
    return b - a;
});

console.log(numbers);
//task 3 String qebul eden bir function yaziriq. Hemin function yeni bir array qaytaracaq, hemin arrayin elementleri functiona gelen stringin sozlerinin herflerinin cemine beraber olmalidir.
console.log("function'a gelen string: hello from the world hu hu");
console.log("bu function yeni bir array qaytarir, hemin arrayin elementleri functiona gelen stringin sozlerinin herflerinin cemine beraber olmalidir.");

function wordLengths(str) {
    let words = str.split(" ");
    let lengths = words.map(function(word) {
        return word.length;
    });
    return lengths;
}

console.log(wordLengths("hello from the world hu hu")); 
