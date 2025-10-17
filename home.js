 let resultBlock = document.getElementById("result");


    document.addEventListener('keydown', (event) => {
      // 1. Кошуу
      if(event.keyCode === 49) {
        let a = +prompt("Биринчи санды киргиз:");
        let b = +prompt("Экинчи санды киргиз:");
        let sum = a + b;
        
        let p = document.createElement("p");
        p.textContent = `${a} + ${b} = ${sum}`;
        resultBlock.appendChild(p);
      }

      // 2. Айырма 
       if(event.keyCode === 50) {
        let a = +prompt("Биринчи санды киргиз:");
        let b = +prompt("Экинчи санды киргиз:");
        let diff = a - b;
        
        let p = document.createElement("p");
        p.textContent = `${a} - ${b} = ${diff}`;
        resultBlock.appendChild(p);
      }

      // 3. Көбөйтүү 
       if(event.keyCode === 51) {
        let a = +prompt("Биринчи санды киргиз:");
        let b = +prompt("Экинчи санды киргиз:");
        let mul = a * b;
        
        let p = document.createElement("p");
        p.textContent = `${a} * ${b} = ${mul}`;
        resultBlock.appendChild(p);
      }

      // 4. Тазалоо 
       if(event.keyCode === 52) {
        resultBlock.innerHTML = ""; // барын өчүр
      }
    });