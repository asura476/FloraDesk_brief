//DATA
import data from './plants.json' with { type: 'json' };
let plants = Object.values(data)
let cardDiv = document.createElement('div')
cardDiv.classList.add('card')
cardDiv.style.width = '18rem;'
let cardBody = document.createElement('div')
let cardImg = document.createElement('img')
let cardH5 = document.createElement('h5')




//VARIABLES
const cardAffichage = document.getElementById("affichageCard");
plants.forEach(() => {

    cardAffichage.appendChild(cardDiv)
    cardDiv.appendChild(cardBody)
    cardBody.append(cardImg, cardH5)

})
console.log(cardDiv)