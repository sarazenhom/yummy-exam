"use strict";

const search = document.getElementById("search")

const categories = document.getElementById("categories")

const area = document.getElementById("area")

const ingredients = document.getElementById("ingredients")

const contact = document.getElementById("contact")

const nameInput = document.getElementById('nameInput')

const emailInput = document.getElementById('emailInput')

const phoneInput = document.getElementById('phoneInput')

const ageInput = document.getElementById('ageInput')

const passwordInput = document.getElementById('passwordInput')

const repasswordInput = document.getElementById('repasswordInput')

const submitBtn = document.getElementById('submitBtn')

const nameAlert = document.getElementById('nameAlert')

const emailAlert = document.getElementById('emailAlert')

const phoneAlert = document.getElementById('phoneAlert')

const ageAlert = document.getElementById('ageAlert')

const passwordAlert = document.getElementById('passwordAlert')

const repasswordAlert = document.getElementById('repasswordAlert')

const tags = document.getElementById('tags')

let categoriesData = '';

async function getCategories() {

    document.querySelector(".loading").classList.remove("d-none");

    try {

        let response = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php')

        categoriesData = await response.json()

    } catch (error) {

        console.log(error)

    }
}

function displayCategories(arr) {

    if (!arr || arr.length === 0) return;

    let cartona = ``;

    for (let i = 0; i < arr.length; i++) {

        cartona += `<div class="col-md-3">
                    <div class="meal position-relative overflow-hidden rounded-2 cursor-pointer" onclick="getCategoriesMeals('${arr[i].strCategory}')">
                        <img class="w-100" src="${arr[i].strCategoryThumb}"
                            alt="${arr[i].strCategory}">
                        <div class="meal-layer position-absolute d-flex align-items-center flex-column text-black p-2">
                            <h3>${arr[i].strCategory}</h3>
                            <p>${arr[i].strCategoryDescription.split(" ").slice(0, 20).join(" ")}</p>
                        </div>
                    </div>
                </div>`;
    }

    document.getElementById('rowData').innerHTML = cartona

    document.querySelector(".loading").classList.add("d-none");

}

async function getCategoriesMeals(category) {

    document.querySelector(".loading").classList.remove("d-none");

    try {

        let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)

        response = await response.json()

        if (response.meals) {

            displayMeals(response.meals.slice(0, 20))

        }
    } catch (error) {

        console.log(error)

    }
}

categories.addEventListener('click', async function () {

    await getCategories()

    displayCategories(categoriesData.categories.slice(0, 20))

    closeMenu();

})

let areaData = ''

async function getArea() {

    document.querySelector(".loading").classList.remove("d-none");

    try {

        let response = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?a=list')

        areaData = await response.json()

    } catch (error) {

        console.log(error);

    }

}

function displayArea() {

    let cartona = ``;

    for (let i = 0; i < areaData.meals.length; i++) {

        cartona += `<div class="col-md-3">
                <div class="rounded-2 text-center cursor-pointer"  onclick="getAreaMeals('${areaData.meals[i].strArea}')">
                        <i class="fa-solid fa-house-laptop fa-4x"></i>
                        <h3>${areaData.meals[i].strArea}</h3>
                </div>
        </div>`;
    }

    rowData.innerHTML = cartona

    document.querySelector(".loading").classList.add("d-none");

}

area.addEventListener('click', async function () {

    await getArea()

    displayArea()

    closeMenu();

})

async function getAreaMeals(area) {

    document.querySelector(".loading").classList.remove("d-none");

    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`)

    response = await response.json()

    displayMeals(response.meals.slice(0, 20))

}

function displayMeals(arr) {

    let cartona = "";

    for (let i = 0; i < arr.length; i++) {

        cartona += `
        <div class="col-md-3">
                <div onclick="getMealDetails('${arr[i].idMeal}')" class="meal position-relative overflow-hidden rounded-2 cursor-pointer">
                    <img class="w-100" src="${arr[i].strMealThumb}" alt="${arr[i].strMeal}" srcset="">
                    <div class="meal-layer position-absolute d-flex align-items-center text-black p-2">
                        <h3>${arr[i].strMeal}</h3>
                    </div>
                </div>
        </div>
        `
    }

    let searchContainer = document.getElementById("searchResults");

    if (searchContainer) {

        searchContainer.innerHTML = cartona;

    } else {

        rowData.innerHTML = cartona;


    }

    document.querySelector(".loading").classList.add("d-none");

}

let ingredientsData = ''

async function getIngredients() {

    document.querySelector(".loading").classList.remove("d-none");

    try {

        let response = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?i=list')

        ingredientsData = await response.json()

    } catch (error) {

        console.log(error);

    }

}

function displayIngredients(arr) {

    let cartona = ``;

    for (let i = 0; i < arr.length; i++) {

        cartona += `<div class="col-md-3">
                <div onclick="getIngredientsMeals('${arr[i].strIngredient}')" class="rounded-2 text-center cursor-pointer">
                        <i class="fa-solid fa-drumstick-bite fa-4x"></i>
                        <h3>${arr[i].strIngredient}</h3>
                        <p>${arr[i].strDescription.split(" ").slice(0, 20).join(" ")}</p>
                </div>
        </div>`;
    }

    rowData.innerHTML = cartona

    document.querySelector(".loading").classList.add("d-none");

}

async function getIngredientsMeals(ingredients) {

    document.querySelector(".loading").classList.remove("d-none");

    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredients}`)

    response = await response.json()

    displayMeals(response.meals.slice(0, 20))

}

ingredients.addEventListener('click', async function () {

    await getIngredients()

    displayIngredients(ingredientsData.meals.slice(0, 20))

    closeMenu();

})

function showContacts() {

    rowData.innerHTML = `<div class="contact min-vh-100 d-flex justify-content-center align-items-center">
    <div class="container w-75 text-center">
        <div class="row g-4">
            <div class="col-md-6">
                <input id="nameInput" onkeyup="inputsValidation(this,'msgName')" type="text" class="form-control" placeholder="Enter Your Name">
                <div id="msgName" class="alert alert-danger w-100 mt-2 d-none">
                    Special characters and numbers not allowed
                </div>
            </div>
            <div class="col-md-6">
                <input id="emailInput" onkeyup="inputsValidation(this,'msgEmail')" type="email" class="form-control " placeholder="Enter Your Email">
                <div id="msgEmail" class="alert alert-danger w-100 mt-2 d-none">
                    Email not valid *exemple@yyy.zzz
                </div>
            </div>
            <div class="col-md-6">
                <input id="phoneInput" onkeyup="inputsValidation(this,'msgPhone')" type="text" class="form-control " placeholder="Enter Your Phone">
                <div id="msgPhone" class="alert alert-danger w-100 mt-2 d-none">
                    Enter valid Phone Number
                </div>
            </div>
            <div class="col-md-6">
                <input id="ageInput" onkeyup="inputsValidation(this,'msgAge')" type="number" class="form-control " placeholder="Enter Your Age">
                <div id="msgAge" class="alert alert-danger w-100 mt-2 d-none">
                    Enter valid age
                </div>
            </div>
            <div class="col-md-6">
                <input id="passwordInput" onkeyup="inputsValidation(this,'msgPassword')" type="password" class="form-control " placeholder="Enter Your Password">
                <div id="msgPassword" class="alert alert-danger w-100 mt-2 d-none">
                    Enter valid password *Minimum eight characters, at least one letter and one number:*
                </div>
            </div>
            <div class="col-md-6">
                <input id="repasswordInput" onkeyup="inputsValidation(this,'msgRepassword')" type="password" class="form-control " placeholder="Repassword">
                <div id="msgRepassword" class="alert alert-danger w-100 mt-2 d-none">
                    Enter valid repassword 
                </div>
            </div>
        </div>
        <button id="submitBtn" class="btn btn-outline-danger disabled px-2 mt-3">Submit</button>
    </div>
</div>`

    const submitBtn = document.getElementById('submitBtn');

    if (submitBtn) {

        submitBtn.addEventListener('click', function () {

            if (!submitBtn.classList.contains('disabled')) {

                document.getElementById('nameInput').value = '';

                document.getElementById('emailInput').value = '';

                document.getElementById('phoneInput').value = '';

                document.getElementById('ageInput').value = '';

                document.getElementById('passwordInput').value = '';

                document.getElementById('repasswordInput').value = '';

            }
        })
    }

    document.querySelector(".loading").classList.add("d-none");

}

function inputsValidation(element, msgId) {

    let text = element.value;

    let regex = {

        msgName: /^[a-zA-Z]{3,20}$/,

        msgEmail: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,

        msgPassword: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,

        msgAge: /^(0?[1-9]|[1-9][0-9]|[1][1-9][1-9]|200)$/,

        msgPhone: /^(\+\d{1,2}\s?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/

    };

    let msg = document.getElementById(msgId);

    let isValid = false;

    if (msgId === 'msgRepassword') {

        isValid = document.getElementById('repasswordInput').value === document.getElementById('passwordInput').value && document.getElementById('passwordInput').value !== '';

    } else {

        isValid = regex[msgId].test(text);

    }

    if (isValid) {

        if (msg != null) {

            msg.classList.add('d-none');

        }
        element.classList.remove('is-invalid');

        element.classList.add('is-valid');

        checkAllValidations();

        return true;

    } else {

        if (msg != null) {

            msg.classList.remove('d-none');
        }
        element.classList.add('is-invalid');

        element.classList.remove('is-valid');

        const submitBtn = document.getElementById('submitBtn');

        if (submitBtn) {

            submitBtn.classList.add('disabled');

        }
        return false;
    }
}

function checkAllValidations() {

    let isAllValid =

        /^[a-zA-Z]{3,20}$/.test(document.getElementById('nameInput').value) &&

        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(document.getElementById('emailInput').value) &&

        /^(\+\d{1,2}\s?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/.test(document.getElementById('phoneInput').value) &&

        /^(0?[1-9]|[1-9][0-9]|[1][1-9][1-9]|200)$/.test(document.getElementById('ageInput').value) &&

        /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(document.getElementById('passwordInput').value) &&

        document.getElementById('repasswordInput').value === document.getElementById('passwordInput').value;

    const submitBtn = document.getElementById('submitBtn');

    if (submitBtn) {

        if (isAllValid) {

            submitBtn.classList.remove('disabled');

        } else {

            submitBtn.classList.add('disabled');

        }
    }
}

contact.addEventListener('click', function () {

    showContacts()

    closeMenu();

})

let detailsData = ''

async function getMealDetails(id) {

    document.querySelector(".loading").classList.remove("d-none");

    try {

        let response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)

        detailsData = await response.json()

    } catch (error) {

        console.log(error);

    }

    displayDetails(detailsData)

}

function displayDetails(meal) {

    let cartona = ``;

    for (let i = 0; i < meal.meals.length; i++) {

        cartona += `<div class="col-md-4">
                <img class="w-100 rounded-3" src="${meal.meals[i].strMealThumb}" alt="${meal.meals[i].strMeal}">
                    <h2>${meal.meals[i].strMeal}</h2>
            </div>
            <div class="col-md-8">
                <h2>Instructions</h2>
                <p>${meal.meals[i].strInstructions}</p>
                <h3><span class="fw-bolder">Area : </span>${meal.meals[i].strArea}</h3>
                <h3><span class="fw-bolder">Category : </span>${meal.meals[i].strCategory}</h3>
                <h3>Recipes :</h3>
                <ul class="list-unstyled d-flex g-3 flex-wrap">
                    <li class="alert alert-info m-2 p-1">${meal.meals[i].strIngredient1}</li><li class="alert alert-info m-2 p-1">${meal.meals[i].strIngredient2}</li><li class="alert alert-info m-2 p-1">2 ${meal.meals[i].strIngredient3}</li><li class="alert alert-info m-2 p-1">${meal.meals[i].strIngredient4}</li>
                    <li class="alert alert-info m-2 p-1">${meal.meals[i].strIngredient5}</li><li class="alert alert-info m-2 p-1">${meal.meals[i].strIngredient6}</li><li class="alert alert-info m-2 p-1">2 ${meal.meals[i].strIngredient7}</li><li class="alert alert-info m-2 p-1">${meal.meals[i].strIngredient8}</li><li class="alert alert-info m-2 p-1">${meal.meals[i].strIngredient9}</li>
                </ul>

                <h3>Tags :</h3>
                <ul class="list-unstyled d-flex g-3 flex-wrap" id='tags'>
                    ${meal.meals[i].strTags}
                </ul>

                <a target="_blank" href="${meal.meals[i].strSource}" class="btn btn-success">Source</a>
                <a target="_blank" href="${meal.meals[i].strYoutube}" class="btn btn-danger">Youtube</a>
            </div>`;
    }

    rowData.innerHTML = cartona

    document.querySelector(".loading").classList.add("d-none");

}

function showSearch() {

    rowData.innerHTML =

        `<div class="container w-75" id="searchContainer">
        <div class="row py-4 ">
            <div class="col-md-6 ">
                <input class="form-control text-black" type="text"
                    placeholder="Search By Name" onkeyup="searchByName(this.value)">
            </div>
            <div class="col-md-6">
                <input maxlength="1"
                    class="form-control text-black" type="text" onkeyup="searchByLetter(this.value)" placeholder="Search By First Letter">
            </div>
        </div>
    </div>
    <div class="row" id="searchResults"></div> 
    `

    document.querySelector(".loading").classList.add("d-none");
}
search.addEventListener('click', function () {

    showSearch()

    closeMenu();

})

async function searchByLetter(letter) {

    document.querySelector(".loading").classList.remove("d-none");

    let resultsContainer = document.getElementById("searchResults");

    if (letter.length > 0) {

        try {

            let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`)

            let data = await response.json()

            if (data.meals) {

                displayMeals(data.meals)

            } else {

                resultsContainer.innerHTML = '<h2 class="text-center">No meals found</h2>'

            }
        } catch (error) {

            console.log(error)

        }

    } else {

        resultsContainer.innerHTML = ""

    }
}

async function searchByName(name) {

    document.querySelector(".loading").classList.remove("d-none");

    let resultsContainer = document.getElementById("searchResults");

    if (name.length > 0) {

        try {

            let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`)

            let data = await response.json()

            if (data.meals) {

                displayMeals(data.meals)

            } else {

                resultsContainer.innerHTML = '<h2 class="text-center">No meals found</h2>'

            }
        } catch (error) {

            console.log(error)

        }
    } else {

        resultsContainer.innerHTML = ""

    }
}

async function startApp() {

    document.querySelector(".loading").classList.remove("d-none");

    try {

        let response = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=');

        let data = await response.json();

        if (data.meals) {

            displayMeals(data.meals.slice(0, 20));

        }

    } catch (error) {

        console.log(error);

    }
}

startApp();

const sideNavMenu = document.querySelector(".side-nav-menu");

const openCloseIcon = document.querySelector(".open-close-icon");

const navLinks = document.querySelectorAll(".nav-tab .links ul li");

function toggleMenu() {

    let navTabWidth = document.querySelector(".nav-tab").offsetWidth;

    if (sideNavMenu.style.left === "0px") {

        sideNavMenu.style.left = `-${navTabWidth}px`;

        openCloseIcon.classList.remove("fa-x");

        openCloseIcon.classList.add("fa-align-justify");

        navLinks.forEach(link => {

            link.style.top = "300px";

        });

    } else {

        sideNavMenu.style.left = "0px";

        openCloseIcon.classList.remove("fa-align-justify");

        openCloseIcon.classList.add("fa-x");

        for (let i = 0; i < navLinks.length; i++) {

            setTimeout(() => {

                navLinks[i].style.top = "0px";

            }, (i + 5) * 100);

        }
    }
}

openCloseIcon.addEventListener("click", toggleMenu);

$(document).ready(function () {

    let navTabWidth = $(".nav-tab").outerWidth();

    $(".side-nav-menu").css("left", `-${navTabWidth}px`);

});

function closeMenu() {

    let navTabWidth = document.querySelector(".nav-tab").offsetWidth;

    sideNavMenu.style.left = `-${navTabWidth}px`;

    openCloseIcon.classList.remove("fa-x");

    openCloseIcon.classList.add("fa-align-justify");

    navLinks.forEach(link => {

        link.style.top = "300px";
        
    });
}