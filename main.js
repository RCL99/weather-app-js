const api = {
    baseURL: "https://api.openweathermap.org/data/2.5",
    key: "b1c971100dbcbbde97feea8929a06b64",
};

const searchbar = document.querySelector(".searchbar");
const container = document.querySelector(".location-container");

let city = localStorage.getItem("city") || "Ekaterinburg";
let store = {};

const dateBuilder = (d) => {
    const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ];
    const days = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
    ];

    const day = days[d.getDay()];
    const date = d.getDate();
    const month = months[d.getMonth()];
    const year = d.getFullYear();

    return `${day} ${month} ${year}`;
};

const kelvinToCelsius = (kelvin) => Math.round(kelvin - 273.15);

const getContent = () => {
    const {name, weather, temp, country} = store;

    return ` <div class="location-box">
                    <div class="location">
                        ${name}, ${country}
                    </div>
                    <div class="date">
                        ${dateBuilder(new Date())}
                    </div>
                    <div class="weather-box">
                        <div class="temp">${temp} °C</div>
                        <div class="weather">${weather}</div>
                    </div>
                </div>`;
};

const renderComponent = () => {
    container.innerHTML = getContent();
};

const renderLoader = () => {
    container.innerHTML = "<span class=\"loader\"></span>";
};

const fetchData = async () => {
    renderLoader();

    const url = `${api.baseURL}/weather?q=${city}&appid=${api.key}`;
    const response = await fetch(url).then((res) => res.json());
    const {name, weather, main: {temp}, sys: {country}} = response;

    store = {
        name,
        weather: weather[0].main,
        temp: kelvinToCelsius(temp),
        country,
    };

    renderComponent();
};

searchbar.addEventListener("keyup", (e) => {
    if (e.key === "Enter" && e.target.value) {
        city = e.target.value;
        localStorage.setItem("city", city);
        e.target.value = "";
        fetchData();
    }
});

fetchData();
