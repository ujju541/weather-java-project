let slideIndex = 1;
let isDarkTheme = true;
showSlide(slideIndex);

// Create water drops on load
createWaterDrops();

function toggleTheme(){
    isDarkTheme = !isDarkTheme;
    const body = document.body;
    const waterDrops = document.querySelectorAll('.water-drop');
    
    if(isDarkTheme){
        body.style.background = 'linear-gradient(135deg,#0c1445,#1a237e,#283593)';
        document.querySelector('.theme-toggle i').className = 'fas fa-moon';
        waterDrops.forEach(drop => drop.classList.remove('light-theme'));
    } else {
        body.style.background = 'linear-gradient(135deg,#e3f2fd,#bbdefb,#90caf9)';
        document.querySelector('.theme-toggle i').className = 'fas fa-sun';
        waterDrops.forEach(drop => drop.classList.add('light-theme'));
    }
}

function createWaterDrops(){
    const container = document.createElement('div');
    container.className = 'water-drops';
    document.body.insertBefore(container, document.body.firstChild);
    
    for(let i = 0; i < 30; i++){
        const drop = document.createElement('div');
        drop.className = 'water-drop';
        
        const size = Math.random() * 30 + 10;
        drop.style.width = size + 'px';
        drop.style.height = size + 'px';
        drop.style.left = Math.random() * 100 + 'vw';
        drop.style.top = Math.random() * 100 + 'vh';
        drop.style.animationDuration = Math.random() * 10 + 10 + 's';
        drop.style.animationDelay = Math.random() * 5 + 's';
        
        container.appendChild(drop);
    }
}

function nextSlide(){
    showSlide(slideIndex += 1);
}

function prevSlide(){
    showSlide(slideIndex -= 1);
}

function firstSlide(){
    showSlide(slideIndex = 1);
}

function currentSlide(n){
    showSlide(slideIndex = n);
}

function showSlide(n){
    const slides = document.getElementsByClassName('slide');
    const dots = document.getElementsByClassName('dot');
    
    if(n > slides.length){
        slideIndex = 1;
    }
    if(n < 1){
        slideIndex = slides.length;
    }
    
    for(let i = 0; i < slides.length; i++){
        slides[i].classList.remove('active');
    }
    
    for(let i = 0; i < dots.length; i++){
        dots[i].classList.remove('active');
    }
    
    slides[slideIndex - 1].classList.add('active');
    dots[slideIndex - 1].classList.add('active');
}

async function getWeather(){

    const city = document.getElementById("city").value;

    const apiKey = "257e2bdff3a26d43bb7059c115310941";

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);

    const data = await response.json();

    document.getElementById("cityName").innerHTML = data.name;
    
    document.querySelector('.weather-card').classList.add('animated');
    
    document.getElementById("temperature").innerHTML =
    `Temperature : ${data.main.temp} °C`;

    document.getElementById("description").innerHTML =
    `Weather : ${data.weather[0].description}`;

    document.getElementById("humidity").innerHTML =
    `Humidity : ${data.main.humidity}%`;

    document.getElementById("wind").innerHTML =
    `Wind Speed : ${data.wind.speed} km/h`;

    // Update background and animations based on weather
    updateWeatherBackground(data.weather[0].main);
}

function updateWeatherBackground(weatherCondition){
    // Remove all weather classes
    document.body.className = '';
    
    // Add appropriate weather class
    const weatherLower = weatherCondition.toLowerCase();
    
    if(weatherLower.includes('clear') || weatherLower.includes('sun')){
        document.body.classList.add('sunny');
    } else if(weatherLower.includes('cloud') || weatherLower.includes('overcast')){
        document.body.classList.add('cloudy');
    } else if(weatherLower.includes('rain') || weatherLower.includes('drizzle')){
        document.body.classList.add('rainy');
        addRainEffect();
    } else if(weatherLower.includes('snow')){
        document.body.classList.add('snowy');
        addSnowEffect();
    } else if(weatherLower.includes('thunderstorm') || weatherLower.includes('storm')){
        document.body.classList.add('thunderstorm');
        addRainEffect();
    } else {
        // Default to sunny if no match
        document.body.classList.add('sunny');
    }
}

function addRainEffect(){
    // Remove any existing animation
    const existingAnim = document.querySelector('.weather-animation');
    if(existingAnim){
        existingAnim.remove();
    }
    
    // Create rain animation container
    const rainContainer = document.createElement('div');
    rainContainer.className = 'weather-animation';
    
    // Create raindrops
    for(let i = 0; i < 50; i++){
        const drop = document.createElement('div');
        drop.className = 'drop';
        
        // Random position and animation delay
        drop.style.left = Math.random() * 100 + 'vw';
        drop.style.animationDelay = Math.random() * 2 + 's';
        drop.style.animationDuration = Math.random() * 2 + 3 + 's';
        drop.style.opacity = Math.random() * 0.5 + 0.3;
        drop.style.width = Math.random() * 2 + 1 + 'px';
        drop.style.height = Math.random() * 10 + 10 + 'px';
        
        rainContainer.appendChild(drop);
    }
    
    // Add to body (positioned behind container)
    document.body.insertBefore(rainContainer, document.body.firstChild);
}

function addSnowEffect(){
    // Remove any existing animation
    const existingAnim = document.querySelector('.weather-animation');
    if(existingAnim){
        existingAnim.remove();
    }
    
    // Create snow animation container
    const snowContainer = document.createElement('div');
    snowContainer.className = 'weather-animation';
    
    // Create snowflakes
    for(let i = 0; i < 30; i++){
        const flake = document.createElement('div');
        flake.className = 'drop';
        flake.style.background = 'white';
        flake.style.borderRadius = '50%';
        
        // Random position and animation delay
        flake.style.left = Math.random() * 100 + 'vw';
        flake.style.animationDelay = Math.random() * 3 + 's';
        flake.style.animationDuration = Math.random() * 3 + 5 + 's';
        flake.style.opacity = Math.random() * 0.6 + 0.2;
        flake.style.width = Math.random() * 3 + 2 + 'px';
        flake.style.height = flake.style.width;
        
        snowContainer.appendChild(flake);
    }
    
    // Add to body (positioned behind container)
    document.body.insertBefore(snowContainer, document.body.firstChild);
}

// Swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
}, false);

document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe(){
    const swipeThreshold = 50;
    if(touchStartX - touchEndX > swipeThreshold){
        nextSlide();
    }
    if(touchEndX - touchStartX > swipeThreshold){
        prevSlide();
    }
}