//VARIABLES
const cardAffichage = document.getElementById("affichageCard");
const referenceNumber = document.getElementById("card-text1")
const pQuantiteGlobal = document.getElementById("card-text2")
const pPrixGlobal = document.getElementById("card-text3")
const filterBar = document.getElementById("filtering-plants")
const searchBar = document.getElementById("editableLanguage")
const sortBar = document.getElementById("sorting-bar")
const formDiv = document.forms['form']
const formBtn = document.getElementById('submitBtn')
const sumbitModifiedPlant = document.getElementById('submit-modified-plant')
const weatherButton = document.getElementById("submit-city")
const weatherForm = document.forms["weather-form"]
const locationDiv = document.getElementById("location")
const dateDiv = document.getElementById("date")
const temperatureDiv = document.getElementById("temperature")
const adviceDiv = document.getElementById("condition")
const weatherDiv = document.getElementById("weather-widget")

// FETCHING DATA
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
        ajouterPlant(plants)

        return plants;

    } catch (error) {
        console.error('Error fetching plants:', error);
    }
}

function getCity() {
    weatherButton.addEventListener('click', (e) => {
        e.preventDefault()
        let searchedForCity = weatherForm.city.value
        locationDiv.innerText = weatherForm.city.value
        async function getCoordinates() {
            const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${searchedForCity}&count=1&language=en&format=json`)
            const data = await response.json()
            const result = await data.results
            console.log(result);
            
            const longitude = result[0].longitude
            const latitude = result[0].latitude
            showWeatherTemperature(longitude, latitude)
        }   

        getCoordinates()
    })
}
async function showWeatherTemperature(coordinateLongitude, coordinateLatitude){
    const responseTemperature = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${coordinateLongitude}&longitude=${coordinateLatitude}&current=temperature_2m`);
    const dataTemperature = await responseTemperature.json()
    const responseDate = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${coordinateLongitude}&longitude=${coordinateLatitude}&daily=temperature_2m_max,temperature_2m_min&timezone=auto`)
    const dateResponse = await responseDate.json()
    console.log(dateResponse);
    
    weatherDiv.style.display = ''
    const temperature = dataTemperature.current.temperature_2m
    temperatureDiv.innerText = temperature
}
// async function showWeatherDate() {

    
// }
getCity()
getPlants()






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
        let buttonDiv = document.createElement('div')
        let deleteBtn = document.createElement('button')
        let modifyBtn = document.createElement('button')
        cardAffichage.appendChild(cardDiv)
        cardDiv.appendChild(cardBody)
        cardDiv.classList.add('card')
        cardDiv.style.width = '18rem'
        cardBody.append(cardPrice, cardCategory, cardImg, cardH5, cardP, cardAvailability, cardDetails, buttonDiv)
        buttonDiv.append(deleteBtn, modifyBtn)
        deleteBtn.textContent = 'delete'
        modifyBtn.textContent = 'modify'
        cardBody.classList.add('card-body')
        cardImg.classList.add('card-img')
        cardImg.setAttribute('id', 'profile-pic')
        cardImg.setAttribute('src', `${plant.image}`)
        cardImg.setAttribute('alt', `${plant.name}`)
        cardH5.textContent = plant.name
        cardP.textContent = plant.scientificName
        cardAvailability.textContent = `units available: ${plant.quantity}`
        if (plant.quantity <= 5) {
            let lowQuantity = document.createElement('div')
            lowQuantity.textContent = "low quantity"
            lowQuantity.style.cssText = 'border: 1px solid red; background-color: red; display: flex; justify-content: end; color: black; border-radius: 5px'
            cardDiv.appendChild(lowQuantity)
        }
        cardDetails.textContent = `${plant.exposition} | ${plant.watering}`
        cardPrice.textContent = `${plant.price.toFixed(2)} DH`
        cardCategory.textContent = plant.category
        deleteBtn.style.cssText = "background:#e53935;color:#fff;border:none;border-radius:6px;padding:10px 18px;font-size:14px;font-weight:600;"
        modifyBtn.style.cssText = "background:#1e88e5;color:#fff;border:none;border-radius:6px;padding:10px 18px;font-size:14px;font-weight:600;"
        cardImg.style.cssText = 'max-width: 10rem; max-height: 10rem; object-fit: cover; display: flex; justify-content: center; align-items: center; margin: 0 auto;'
        cardH5.style.cssText = 'text-align: center; font-size: 1.2rem; font-weight: bold; margin-top: 0.5rem;'
        cardP.style.cssText = 'text-align: center; font-size: 0.9rem; margin-top: 0.5rem;'
        cardAvailability.style.cssText = 'text-align: center; font-size: 0.9rem; margin-top: 0.5rem;'
        cardDetails.classList.add('card-details')
        cardDetails.style.cssText = 'text-align: left; font-size: 0.8rem; margin-top: 0.5rem;border-top: 1px solid black; padding-top: 0.5rem;'
        cardPrice.classList.add('card-price')
        cardPrice.style.cssText = 'text-align: left; font-size: 1.2rem; font-weight: bold; margin-top: 0.5rem;'
        cardCategory.style.cssText = 'text-align: left; font-size: 1.2rem; font-weight: bold; margin-top: 0.5rem;'
        deleteBtn.setAttribute('class', 'delete-btn')
        deleteBtn.setAttribute('data-id', plant.id)
        modifyBtn.setAttribute('class', 'modify-btn')
        modifyBtn.setAttribute('data-id', plant.id)
        modifyBtn.setAttribute('data-bs-toggle', 'drawer')
        modifyBtn.setAttribute('data-bs-target', '#drawerExample')
        modifyBtn.setAttribute('aria-controls', 'drawerExample')
    })
    supprimerPlant(arr)
    modifyPlant(arr)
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
function ajouterPlant(arr) {
    formBtn.addEventListener('click', (e) => {
        e.preventDefault()
        const plantId = 'plt-121'
        const plantName = formDiv.plantName.value
        const plantSciName = formDiv.scientific.value
        const plantCategory = formDiv.category.value
        const plantExpo = formDiv.exposition.value
        const plantWater = formDiv.watering.value
        const plantQuantite = parseInt(formDiv.quantity.value)
        const plantPrice = parseInt(formDiv.price.value)
        const plantImage = formDiv.image.value

        arr.push(addToPlantArray(plantId, plantName, plantSciName, plantCategory, plantExpo, plantWater, plantQuantite, plantPrice, plantImage))
        displayPlants(arr)
    })
}
function addToPlantArray(id, name, scientificName, category, exposition, watering, quantity, price, image) {
    let plant = {
        id, name, scientificName, category, exposition, watering, quantity, price, image
    }
    return plant
    // if (validationForm(plant)) { return plant }
}

// function validationForm(object) {
//     try {
//         validationWords(object.name)
//         validationWords(object.scientificName)
//         validationWords(object.category)
//         validationWords(object.exposition)
//         validationWords(object.watering)
//         validationNumbers(object.quantity)
//         validationNumbers(object.quantity)
//         validationURL(object.image)
//         return true
//     } catch (error) {
//         console.error(error);
//         return false
//     }
// }


//REGEX VALIDATION
function validationWords(input) {
    let regex = /^[A-Za-z]+(?: [A-Za-z]+){0,2}$/
    if (!regex.test(input)) {
        throw new Error("NAME INVALID")
    }
    return regex.test(input)
}
function validationNumbers(input) {
    let regex = /^(?:[1-9]\d{0,5}|1000000)$/
    if (!regex.test(input)) {
        throw new Error("NUMBER INVALID")
    }
    return regex.test(input)
}
function validationURL(input) {
    let regex = /^https?:\/\/(?:www\.)?[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+[^\s]*$/
    if (!regex.test(input)) {
        throw new Error("URL INVALID")
    }
    return regex.test(input)
}
function supprimerPlant(arr) {
    let buttonDelete = document.querySelectorAll('.delete-btn')
    buttonDelete.forEach((button) => {
        button.addEventListener('click', (e) => {
            let getId = e.currentTarget.dataset.id
            let getIndex = arr.findIndex(plant => plant.id === getId)
            if (getIndex != -1) {
                arr.splice(getIndex, 1)
                cardAffichage.innerHTML = ''
                displayPlants(arr);
            }
        })
    })
}

function modifyPlant(arr) {
    let buttonModify = document.querySelectorAll('.modify-btn')
    buttonModify.forEach((button) => {
        button.addEventListener('click', (e) => {
            sumbitModifiedPlant.style.display = ''
            formBtn.style.display = 'none'
            let getId = e.currentTarget.dataset.id
            let originalPlant = arr.find(plant => plant.id === getId)

            if (originalPlant) {
                formDiv.plantId.value = originalPlant.id
                formDiv.plantName.value = originalPlant.name
                formDiv.scientific.value = originalPlant.scientificName
                formDiv.category.value = originalPlant.category
                formDiv.exposition.value = originalPlant.exposition
                formDiv.watering.value = originalPlant.watering
                formDiv.quantity.value = originalPlant.quantity
                formDiv.price.value = originalPlant.price
                formDiv.image.value = originalPlant.image
            }

            sumbitModifiedPlant.addEventListener('click', (e) => {

                e.preventDefault()
                let originalPlant = arr.find(plant => plant.id === formDiv.plantId.value)
                originalPlant.name = formDiv.plantName.value
                originalPlant.scientificName = formDiv.scientific.value
                originalPlant.category = formDiv.category.value
                originalPlant.exposition = formDiv.exposition.value
                originalPlant.watering = formDiv.watering.value
                originalPlant.quantity = parseInt(formDiv.quantity.value)
                originalPlant.price = parseInt(formDiv.price.value)
                originalPlant.image = formDiv.image.value

                cardAffichage.innerHTML = ''
                displayPlants(arr)

            })
        })
    })
}

