const getAllBtn = document.getElementById("getAll");
const getSomeBtn = document.getElementById("getSome");
const reset = document.getElementById("reset");

getAllBtn.addEventListener("click", async function fetchAll(){

    try{
        const response = await fetch('https://dan-collins-dev.github.io/dummy-data-fetching-repo/data/users.json');
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const cardArr = await response.json();
        for(i in cardArr){
            const newCard = document.createElement("div");
            newCard.setAttribute('class', 'userCard');
            newCard.appendChild(document.createTextNode(cardArr[i].firstName + ' ' + cardArr[i].lastName));
            newCard.appendChild(document.createElement('br'));
            newCard.appendChild(document.createTextNode(cardArr[i].email));
            newCard.appendChild(document.createElement('br'));
            newCard.appendChild(document.createTextNode(cardArr[i].companyName));
            newCard.appendChild(document.createElement('br'));
            newCard.appendChild(document.createTextNode(cardArr[i].yearsEmployed));
            const display = document.getElementById("cardDisplay");
            display.appendChild(newCard);
        }
    }
    catch(error){
        console.error(error);
    }
});



getSomeBtn.addEventListener("click", async function fetchSome(){

    try{
        const response = await fetch('https://dan-collins-dev.github.io/dummy-data-fetching-repo/data/users.json');
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const cardArr = await response.json();
        const filteredArr = cardArr.filter((element) => element.yearsEmployed > 10);
        for(i in filteredArr){
            const newCard = document.createElement("div");
            newCard.setAttribute('class', 'userCard');
            newCard.appendChild(document.createTextNode(filteredArr[i].firstName + ' ' + filteredArr[i].lastName));
            newCard.appendChild(document.createElement('br'));
            newCard.appendChild(document.createTextNode(filteredArr[i].email));
            newCard.appendChild(document.createElement('br'));
            newCard.appendChild(document.createTextNode(filteredArr[i].companyName));
            newCard.appendChild(document.createElement('br'));
            newCard.appendChild(document.createTextNode(filteredArr[i].yearsEmployed));
            const display = document.getElementById("cardDisplay");
            display.appendChild(newCard);
        }
    }
    catch(error){
        console.error(error.message);
    }    
});



reset.addEventListener("click", function clearCards(){
    const display = document.getElementById("cardDisplay");
    while(display.firstChild){
        display.removeChild(display.lastChild);
    }
});