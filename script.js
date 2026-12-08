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
const conditionDiv = document.getElementById("condition")
const weatherDiv = document.getElementById("weather-widget")
const adviceDiv = document.getElementById("advice")
const windSpeedDiv = document.getElementById("wind-speed")


// FETCHING DATA
async function getPlants() {
    const dataFromLS = localStorage.getItem("plants");
    if (dataFromLS) {
        const plants = JSON.parse(dataFromLS);
        initUI(plants);
        return plants;
    }

    try {
        const response = await fetch('/plants.json')
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json()
        const plants = data.plants
        localStorage.setItem("plants", JSON.stringify(plants)); // seed
        initUI(plants);
        return plants;
    } catch (error) {
        console.error('Error fetching plants:', error);
    }
}
//FUNCTION CALLING
function initUI(plants) {
    displayPlants(plants)
    showStatistics(plants)
    searchPlant(plants)
    filterPlant(plants)
    sortPlants(plants)
    ajouterPlant(plants)
}
function savePlants(plants) {
    localStorage.setItem("plants", JSON.stringify(plants));
}
function getCity() {
    weatherButton.addEventListener('click', (e) => {
        e.preventDefault()
        let searchedForCity = weatherForm.city.value
        weatherDiv.style.display = '';
        const loading = document.createElement('h3');
        loading.id = 'weather-loading';
        loading.textContent = 'Fetching data...';
        loading.style.cssText = 'color: #555; font-weight: bold;';
        weatherDiv.appendChild(loading);
        async function getCoordinates() {
            try {
                const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${searchedForCity}&count=1&language=en&format=json`)
                const data = await response.json()
                const result = await data.results

                locationDiv.innerText = `${weatherForm.city.value}, ${result[0].country}`

                const longitude = result[0].longitude
                const latitude = result[0].latitude

                await Promise.all([showWeatherTemperature(latitude, longitude),
                showWeatherPercipitation(latitude, longitude),
                showWindSpeed(latitude, longitude)]);
                removeLoading();
                function removeLoading() {
                    const el = document.getElementById('weather-loading');
                    if (el) el.remove();
                }

            } catch (error) {

                let noCity = document.createElement('h2')
                noCity.style.cssText = 'color: red; font-weight: bold'
                noCity.innerText = "Wrong City Name"
                weatherDiv.innerHTML = ''
                weatherDiv.appendChild(noCity)
            }
        }
        getCoordinates()
    })

}

async function showWeatherTemperature(coordinateLatitude, coordinateLongitude) {
    const responseTemperature = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${coordinateLatitude}&longitude=${coordinateLongitude}&current=temperature_2m`);
    const dataTemperature = await responseTemperature.json()


    weatherDiv.style.display = ''
    const temperature = dataTemperature.current.temperature_2m
    temperatureDiv.innerText = temperature
}
async function showWeatherPercipitation(coordinateLatitude, coordinateLongitude) {

    const responsePrecipitation = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${coordinateLatitude}&longitude=${coordinateLongitude}&current=precipitation`)
    const dataOfPrecipitation = await responsePrecipitation.json()



    const fetchConseilFromJSON = await fetch("weather.json")
    const conseilFromJSON = await fetchConseilFromJSON.json()

    const precipitation = dataOfPrecipitation.current.precipitation

    if ([0, 1, 2, 3].includes(precipitation)) {
        adviceDiv.innerText = "Ideal for sowing, spraying, and harvesting"
    }

    else if ([45, 48].includes(precipitation)) {
        adviceDiv.innerText = "Skip spraying and harvesting"
    }

    else if ([51, 53, 55, 56, 57].includes(precipitation)) {
        adviceDiv.innerText = "Skip irrigation, but protect seedlings from freezing drizzle."
    }

    else if ([61, 63, 65, 66, 67].includes(precipitation)) {
        adviceDiv.innerText = "Manage drainage and delay planting or fertilizing"
    }

    else if ([95, 96, 97, 99].includes(precipitation)) {
        adviceDiv.innerText = "Stop all fieldwork and protect crops and livestock"
    }

    else {
        adviceDiv.innerText = "Work in the gaps and guard seedbeds from violent downpours."
    }

    conditionDiv.innerText = `Precipitation: ${conseilFromJSON[precipitation]}`

}
async function showWindSpeed(coordinateLatitude, coordinateLongitude) {
    const responseWindSpeed = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${coordinateLatitude}&longitude=${coordinateLongitude}&current=wind_speed_10m`)
    const dataWindSpeed = await responseWindSpeed.json()
    windSpeedDiv.innerText = `Wind Speed: ${dataWindSpeed.current.wind_speed_10m} KM/H`
}
getCity()
getPlants()




function displayPlants(arr) {
    try {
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
                lowQuantity.style.cssText = 'border: 1px solid red; background-color: #F08080; display: flex; justify-content: end; color: black; border-radius: 5px'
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
            cardBody.style.cssText = 'background-color: #98FB98; border-radius: 10px'
        })
    } catch (error) {


        let noCity = document.createElement('h2')
        noCity.style.cssText = 'color: red; font-weight: bold;'
        noCity.innerText = "No Plants With This Name"
        cardAffichage.innerHTML = ''
        cardAffichage.appendChild(noCity)
    }


    supprimerPlant(arr)
    modifyPlant(arr)
}
function showStatistics(arr) {
    referenceNumber.innerText = arr.reduce((acc, plant) => { return acc + (plant.quantity > 0) }, 0)

    const nombreGlobal = arr.reduce((acc, plant) => { return acc + plant.quantity }, 0)
    pQuantiteGlobal.innerText = nombreGlobal

    const prixGlobal = arr.reduce((acc, plant) => { return acc + (plant.quantity * plant.price) }, 0)
    pPrixGlobal.innerText = `${prixGlobal} DH`
}
function searchPlant(arr) {



    searchBar.addEventListener('input', (e) => {
        const valueFromInput = e.target.value.trim()
        if (valueFromInput == '') {
            cardAffichage.innerHTML = '';
            displayPlants(arr);
            return;
        }
        const searchedPlantsArray = arr.filter(plant =>
            plant.name.toLowerCase().includes(valueFromInput) ||
            plant.scientificName.toLowerCase().includes(valueFromInput)
        );
        cardAffichage.innerHTML = ''
        displayPlants(searchedPlantsArray)
        if (searchedPlantsArray.length == 0) {
            let noPlants = document.createElement('h2')
            noPlants.style.cssText = 'color: red; font-weight: bold'
            noPlants.innerText = "No Plant with this name"
            cardAffichage.innerHTML = ''
            cardAffichage.appendChild(noPlants)
        }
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
        if (e.target.value == "Quantité en stock croissant") {
            let plantSorted = arr.sort((a, b) => a.quantity - b.quantity)
            cardAffichage.innerHTML = ''
            displayPlants(plantSorted);
        }
        if (e.target.value == "Quantité en stock décroissant") {
            let plantSorted = arr.sort((a, b) => b.quantity - a.quantity)
            cardAffichage.innerHTML = ''
            displayPlants(plantSorted);
        }
    })
}
function ajouterPlant(arr) {
    formBtn.addEventListener('click', (e) => {
        e.preventDefault()
        const plantId = Date.now()
        const plantName = formDiv.plantName.value
        const plantSciName = formDiv.scientific.value
        const plantCategory = formDiv.category.value
        const plantExpo = formDiv.exposition.value
        const plantWater = formDiv.watering.value
        const plantQuantite = parseInt(formDiv.quantity.value)
        const plantPrice = parseInt(formDiv.price.value)
        let plantImage = formDiv.image.value
        if (plantImage == "") {
            plantImage = "assets/logo.jpg"
        }
        let newPlant = addToPlantArray(plantId, plantName, plantSciName, plantCategory, plantExpo, plantWater, plantQuantite, plantPrice, plantImage)
        if(!newPlant) return
        arr.push(newPlant)

        savePlants(arr);
        cardAffichage.innerHTML = ''
        displayPlants(arr)
    })
}

function addToPlantArray(id, name, scientificName, category, exposition, watering, quantity, price, image) {
    let plant = { id, name, scientificName, category, exposition, watering, quantity, price, image }

    if (!validationForm(plant)) { return null }
    return plant
}

function validationForm(object) {
    try {
        validationWords(object.name)
        validationWords(object.scientificName)
        validationWords(object.category)
        validationWords(object.exposition)
        validationWords(object.watering)
        validationNumbers(object.quantity)
        validationNumbers(object.price)
        return true
    } catch (error) {

        let errorInNewPlant = document.createElement('div')
        errorInNewPlant.innerText = "Invalid Plant"
        errorInNewPlant.style.cssText = "font-weight: bold; color: red; display: flex; align-items: start"
        formDiv.appendChild(errorInNewPlant)
        return false
    }
}


//REGEX VALIDATION

function validationWords(input) {
    let regex = /^[A-Za-zÀ-ÖØ-öø-ÿ' -]+$/
    if (!regex.test(input)) {
        throw new Error("NAME INVALID")
    }
    return regex.test(input)
}
function validationNumbers(input) {
    let regex = /^[0-9]+$/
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
            let getIndex = arr.findIndex(plant => plant.id == getId)
            Swal.fire({
                title: "Are you sure?",
                text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes, delete it!"
            }).then((result) => {
                if (result.isConfirmed) {
                    if (getIndex != -1) {
                        arr.splice(getIndex, 1)
                        savePlants(arr);
                        cardAffichage.innerHTML = ''
                        displayPlants(arr);
                    }
                    Swal.fire({
                        title: "Deleted!",
                        text: "Your file has been deleted.",
                        icon: "success"
                    });
                }
            })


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

            let originalPlant = arr.find(plant => plant.id == getId)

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
                let originalPlant = arr.find(plant => plant.id == formDiv.plantId.value)
                originalPlant.name = formDiv.plantName.value
                originalPlant.scientificName = formDiv.scientific.value
                originalPlant.category = formDiv.category.value
                originalPlant.exposition = formDiv.exposition.value
                originalPlant.watering = formDiv.watering.value
                originalPlant.quantity = parseInt(formDiv.quantity.value)
                originalPlant.price = parseInt(formDiv.price.value)
                originalPlant.image = formDiv.image.value
                savePlants(arr);
                cardAffichage.innerHTML = ''
                displayPlants(arr)
                formBtn.style.display = '';
                sumbitModifiedPlant.style.display = 'none';

            })
        })
    })
}


//BURGER MENU
const toggle = document.getElementById('menuToggle')
const sidebar = document.querySelector('.sidebar')
const overlay = document.getElementById('overlay')

toggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('active')
});

overlay.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('active')
})
