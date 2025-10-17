let number = document.getElementById('number')

let numbers = [2, 4, 7, 10]
number.innerHTML = numbers.map((dastan) => dastan*2).join(" - ")

let mirhat = [10, 20, 30, 40]
// alert(5**2) - ** - возведение в степень
let kvadrat = document.getElementById('kvadrat')
kvadrat.innerHTML = mirhat.map((m) => m**2).join(" ")

let boys = ["Ыйманбек, Дастан, Арсен, Залкар, Бека, Иман"]
let yiman = document.getElementById('boys')
yiman.innerHTML = boys.map((boy) => {
    return `
    <h1>${boy}</h1>`
}).join(" - ")

// Keydown
let count = 0
let span = document.getElementById('count')
let result = document.getElementById('result')
document.addEventListener('keydown', function(event) {
    if(event.keyCode == 13) {
        count++
        span.innerHTML = count
    }
    if(event.keyCode == 65) {
        count--
        span.innerHTML = count
    }
    if (event.keyCode == 67) {
        let num = +prompt("Введите число")
        let h1 = document.createElement('h1')
        h1.textContent = "Результат: " + (num * count)
        result.appendChild(h1)    
        
        // ctrl - Введите число: 
        // Промпттагы санга + count
        // вывести результат в тег span
    }
        if (event.keyCode == 17) {
        let num = +prompt("Введите число")
        let span = document.createElement('span')
        span.textContent = "Сумма: " + (num + count)
        result.appendChild(span)
        }
})

// setTimeout - кайсы ишти жасайын, канча убакыттан  кийин
// seTInterval - канча ишти жасайын ,


function iman(){
   alert("Привет ")
}
 setInterval(iman, 2000)


 let user = [
   {
      name:"акылай",
      age:14
   },
   {
      name:"maral",
      age:19
   },
   {
      name:"Aiperi",
      age:17
   },
   {
      name:"Iliyz",
      age:17
   }
 ]
 let big = user.filter(function(user) {
   return user.age >= 17
 })

 let student = document.getElementById('student')
 student.innerHTML = big.map(function(user) {
      return `<h1>Имя: ${user.name}, Возраст: ${user.age}</h1>`;
 }).join(" ")