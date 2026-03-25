

let field1 = 'Hello'
let field2 = 'World'

if (field1 && field2 !== ""){
    console.log('Обидва поля заповнені')
}
else{
    console.log('Не всі поля заповнені')
}

/////////////2///////////

let number1 = 10
let number2 = 20
let sum = number1+number2

if(sum > 10){
    console.log('Сума більше 10')
}
else{
    console.log('Сума менше 10 або дорівнює 10')
}

//////////3//////////
let string1 = 'JavaScript'

if(string1.includes("JavaScript")){
    console.log('Текст містить слово JavaScript')
}else{
    console.log('Текст не містить JavaScript')
    
}


//////////4///////
let another_number = 15

if(another_number > 10 && another_number<20){
    console.log('Число входить в діапазот 10 до 20')
}else{
    console.log('Число не входить в діапазон 10 до 20')
}



////////////5////////

let name = "Ivan";
let email = "ivan@gmail.com";
let password = "123456";


let isNameValid = name.length >= 3;
let isEmailValid = email.includes("@") && email.includes(".");
let isPasswordValid = password.length >= 6;

if (isNameValid && isEmailValid && isPasswordValid) {
    console.log("Перенаправлення на іншу сторінку");
} else {
    console.log("Помилка: неправильне заповнення");
}