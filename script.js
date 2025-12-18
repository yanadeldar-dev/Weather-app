const api = {
    endpoint: "https://api.openweathermap.org/data/2.5/",
    key: "f2d91c5f66307bbe7ce54f26fccf5b70"
}

const input = document.querySelector("#input");
input.addEventListener("keypress", enter);

function enter(e) {
    if (e.keyCode === 13) {
        getInfo(input.value);
    }
}

async function getInfo(data) {
    const res = await fetch(`${api.endpoint}weather?q=${data}&units=metric&appID=${api.key}`);
    const resRecieved = await res.json();
    displayResult(resRecieved);
}

function displayResult(resRecieved) {
    let city = document.querySelector("#city");
    city.textContent = `${resRecieved.name}, ${resRecieved.sys.country}`;

    getOurDate();
    let temperature = document.querySelector("#temperature");
    temperature.innerHTML = `${Math.round(resRecieved.main.temp)}<span>°</span>`;

    let feelsLike = document.querySelector("#feelsLike");
    feelsLike.innerHTML = `${Math.round(resRecieved.main.feels_like)}<span>°</span>`;

    let conditions = document.querySelector("#conditions");
    conditions.textContent = `${resRecieved.weather[0].main}`;

    let variation = document.querySelector("#variation");
    variation.innerHTML = "Min: " + `${Math.round(resRecieved.main.temp_min)}<span>°</span>` + " " + "Max " + `${Math.round(resRecieved.main.temp_max)}<span>°</span>`;
}

function getOurDate() {
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const myDate = new Date();
      
    let day = days[myDate.getDay()];
    
    let todayDay = myDate.getDate();

    let todayMonth = months[myDate.getMonth()];

    let year = myDate.getFullYear();

    let showDate = document.querySelector("#date");
    showDate.textContent = `${day}` + " " + `${todayDay}` + " " + `${todayMonth}` + " " + `${year}` 
    
}
