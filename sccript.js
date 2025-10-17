    let users = [
      {name: "Айпери", age: 19, city: "Бишкек"},
      {name: "Мирхат", age: 16, city: "Ош"},
      {name: "Иман", age: 21, city: "Каракол"},
      {name: "Атай", age: 17, city: "Нарын"},
      {name: "Нурия", age: 22, city: "Бишкек"},
      {name: "Санжар", age: 15, city: "Талас"},
      {name: "Жийде", age: 18, city: "Баткен"},
      {name: "Эрмек", age: 25, city: "Ош"},
      {name: "Айзада", age: 14, city: "Жалал-Абад"},
      {name: "Каныкей", age: 20, city: "Кара-Балта"}
    ];

    const container = document.getElementById("users-container");
    const filter = document.getElementById("filter");
    const reset = document.getElementById("reset");

    // Колдонуучуларды чыгарган функция
    function displayUsers(userList) {
      container.innerHTML = ""; // тазалоо
      userList.map(user => {
        const card = document.createElement("div");
        card.className = "user-card";

        const name = document.createElement("div");
        name.textContent = user.name;
        name.className = user.age > 18 ? "name-adult" : "name-minor";

        const age = document.createElement("div");
        age.textContent = "Жашы: " + user.age;

        const city = document.createElement("div");
        city.textContent = "Шаары: " + user.city;

        card.appendChild(name);
        card.appendChild(age);
        card.appendChild(city);

        container.appendChild(card);
      });
    }

    // Алгач бардык колдонуучуларды көрсөтөбүз
    displayUsers(users);

    // Чоң курактагыларды гана көрсөтүү
    filter.addEventListener("click", () => {
      const adults = users.filter(user => user.age > 18);
      displayUsers(adults);
    });

    // Бардык колдонуучуларды кайра көрсөтүү
    reset.addEventListener("click", () => {
      displayUsers(users);
    });

     let big = users.filter(function(users) {
   return users.age >= 17
 })

 let filters = document.getElementById('filter')
 filter.innerHTML = big.map(function(users) {
      return `<h1>Имя: ${users.name}, Возраст: ${users.age}</h1>`;
 }).join(" ")



//  let sh = 0;
//     const span = document.getElementById('sh');
//     const thh = document.getElementById('th');



//     // Клавиатура баскычтарын кармап туруу
//     document.addEventListener('keydown', (event) => {
//       const keyCode = event.keyCode;

//       if (keyCode == 13) {
//         let h1 = document.createElement('h1')
//         sh += 5;
//         h1.textContent = sh

//         // span.textContent = score
//         // scoreDisplay.textContent = score + 5
//         document.body.appendChild(h1)
    
//       } 
//       if (keyCode === 65) {

//         let h3 = document.createElement('h3')
//         sh -= 3;
//         h3.textContent = sh
//         document.body.appendChild(h3)
//       } 
//       if (keyCode === 67) {
//         const h2 = document.createElement('h2');
//         h2.textContent =`Натыйжа: ${sh} `
//         // resultDiv.innerHTML = '';
//         document.body.appendChild(h2);
//       }
//        if (keyCode === 82) {
//         sh = 0;
//         thh.innerHTML = '';
//       }

//       shDisplay.textContent = sh;
//     });
//        // 10 секунддан кийин жыйынтыкты көрсөтүү
//     // setTimeout(() => {
//     //   alert(`⏰ Убакыт бүттү! Сиздин жыйынтык: ${score}`
//     //   );
//     // }, 1000);