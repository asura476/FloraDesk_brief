FloraDesk
A plant management dashboard. You can add plants, delete them, edit them, search, filter, sort, and also check the weather in any city.


What it does
Shows a dashboard with total number of plants, total quantity and total value in DH

Displays all plants as cards with image, name, scientific name, price, category, exposition, watering and quantity

If a plant has 5 or less in stock, it shows a little "low quantity" red label

You can add a plant with the form in the sidebar drawer

You can delete a plant (it asks you first with SweetAlert)

You can modify a plant (it fills the same form with the existing values)

Search plants by name

Filter by category

Sort by name (A-Z / Z-A), price (low/high) or quantity

Weather widget: type a city, it finds coordinates with Open-Meteo geocoding and shows temperature, precipitation/condition, advice, and wind speed

Files
index.html — the page structure and style

script.js — all the JavaScript (variables, fetching, display, search, filter, sort, add, delete, modify)

plants.json — the plants data

weather.json — precipitation code → description (used for the condition text)



Problems

Search only finds exact name match

When I add or delete a plant the statistics (top cards) don't update until reload. I call showStatistics only on fetch.

The form validation regex ^[A-Za-z]+$ rejects names with spaces or accents (like "Plante d'intérieur"), so some valid input is blocked.

validationNumbers(object.quantity) is called twice instead of checking the price too.

Everything is in one big file, I should split it later.

Not responsive yet, it's desktop only.