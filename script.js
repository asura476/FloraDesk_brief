// FFETCHING DATA
async function getPlants() {
    const response = await fetch('/plants.json')
    try {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json()
        const plants = data.plants
        displayPlants(plants)
        showStatistics(plants)
        searchPlant(plants)
        filterPlant(plants)
        sortPlants(plants)
        return plants;

    } catch (error) {
        console.error('Error fetching plants:', error);
    }
}
getPlants()


//VARIABLES
const cardAffichage = document.getElementById("affichageCard");
const referenceNumber = document.getElementById("card-text1")
const pQuantiteGlobal = document.getElementById("card-text2")
const pPrixGlobal = document.getElementById("card-text3")
const filterBar = document.getElementById("filtering-plants")
const searchBar = document.getElementById("editableLanguage")
const sortBar = document.getElementById("sorting-bar")



function displayPlants(arr) {

    arr.forEach((plant) => {
        let cardDiv = document.createElement('div')
        let cardBody = document.createElement('div')
        let cardImg = document.createElement('img')
        let cardH5 = document.createElement('h5')
        let cardP = document.createElement('p')
        let cardDetails = document.createElement('div')
        let cardPrice = document.createElement('p')
        let cardCategory = document.createElement('p')
        let cardAvailability = document.createElement('p')
        cardAffichage.appendChild(cardDiv)
        cardDiv.appendChild(cardBody)
        cardDiv.classList.add('card')
        cardDiv.style.width = '18rem'
        cardBody.append(cardPrice, cardCategory, cardImg, cardH5, cardP, cardAvailability, cardDetails)
        cardBody.classList.add('card-body')
        cardImg.classList.add('card-img')
        cardImg.setAttribute('src', `${plant.image}`)
        cardImg.setAttribute('alt', `${plant.name}`)
        cardH5.textContent = plant.name
        cardP.textContent = plant.scientificName
        cardAvailability.textContent = `units available: ${plant.quantity}`
        cardDetails.textContent = `${plant.exposition} | ${plant.watering}`
        cardPrice.textContent = `${plant.price.toFixed(2)} DH`
        cardCategory.textContent = plant.category
        cardImg.style.cssText = 'max-width: 10rem; max-height: 10rem; object-fit: cover; display: flex; justify-content: center; align-items: center; margin: 0 auto;'
        cardH5.style.cssText = 'text-align: center; font-size: 1.2rem; font-weight: bold; margin-top: 0.5rem;'
        cardP.style.cssText = 'text-align: center; font-size: 0.9rem; margin-top: 0.5rem;'
        cardAvailability.style.cssText = 'text-align: center; font-size: 0.9rem; margin-top: 0.5rem;'
        cardDetails.classList.add('card-details')
        cardDetails.style.cssText = 'text-align: left; font-size: 0.8rem; margin-top: 0.5rem;border-top: 1px solid black; padding-top: 0.5rem;'
        cardPrice.classList.add('card-price')
        cardPrice.style.cssText = 'text-align: left; font-size: 1.2rem; font-weight: bold; margin-top: 0.5rem;'
        cardCategory.style.cssText = 'text-align: left; font-size: 1.2rem; font-weight: bold; margin-top: 0.5rem;'
    })
}
function showStatistics(arr) {
    referenceNumber.innerText = arr.length

    const nombreGlobal = arr.reduce((acc, plant) => { return acc + plant.quantity }, 0)
    pQuantiteGlobal.innerText = nombreGlobal

    const prixGlobal = arr.reduce((acc, plant) => { return acc + (plant.quantity * plant.price) }, 0)
    pPrixGlobal.innerText = prixGlobal
}
function searchPlant(arr) {
    const searchedPlantsArray = []

    searchBar.addEventListener('input', (e) => {
        let searchedPlant = arr.find(plant => plant.name === e.target.value)
        searchedPlantsArray.push(searchedPlant)
        cardAffichage.innerHTML = ''
        displayPlants(searchedPlantsArray)
    })
}
function filterPlant(arr) {
    let filteredPlantsArray = []

    filterBar.addEventListener('input', (e) => {
        if (e.target.value == 'everything') {
            cardAffichage.innerHTML = ''
            displayPlants(arr)
            return
        }

        let filteredPlant = arr.filter(plant => plant.category == e.target.value)
        filteredPlantsArray = filteredPlant
        cardAffichage.innerHTML = ''
        displayPlants(filteredPlantsArray);
    })
}
function sortPlants(arr) {
    sortBar.addEventListener('input', (e) => {
        if (e.target.value == 'everything') {
            cardAffichage.innerHTML = ''
            displayPlants(arr)
            return
        }
        if (e.target.value == "Alphabet A-Z") {
            let plantSorted = arr.sort((a, b) => a.name.localeCompare(b.name))
            cardAffichage.innerHTML = ''
            displayPlants(plantSorted);
        }
        if (e.target.value == "Alphabet Z-A") {
            let plantSorted = arr.sort((a, b) => b.name.localeCompare(a.name))
            cardAffichage.innerHTML = ''
            displayPlants(plantSorted);
        }
        if (e.target.value == "Price croissant") {
            let plantSorted = arr.sort((a, b) => a.price - b.price)
            cardAffichage.innerHTML = ''
            displayPlants(plantSorted);
        }
        if (e.target.value == "Price décroissant") {
            let plantSorted = arr.sort((a, b) => b.price - a.price)
            cardAffichage.innerHTML = ''
            displayPlants(plantSorted);
        }
        if (e.target.value == "Quantité en stock") {
            let plantSorted = arr.sort((a, b) => a.quantity - b.quantity)
            cardAffichage.innerHTML = ''
            displayPlants(plantSorted);
        }
    })
}
function ajouterPlant() {
    
}