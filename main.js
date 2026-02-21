const input = document.querySelector('#in');
const btn = document.querySelector('#btn');
const body = document.querySelector('#bg');

const API_KEY = '6c3b4d54ddmsh2f07fa46d0f197cp1ac266jsn73c96f7452ec';

const updateWeather = (city) => {
    const cityName = city || input.value.trim();
    if (!cityName) return;
    const url = `https://weatherapi-com.p.rapidapi.com/forecast.json?q=${cityName}&days=7&lang=uz`;

    fetch(url, { headers: { 'x-rapidapi-key': API_KEY } })
        .then(res => res.json())
        .then(data => {
            if (data.error) return alert("Shahar topilmadi!");

         
            document.querySelector('#name').textContent = data.location.name;
            document.querySelector('#temp').textContent = Math.round(data.current.temp_c) + "°";
            document.querySelector('#desc').textContent = data.current.condition.text;
            document.querySelector('#icon').src = "https:" + data.current.condition.icon;
            document.querySelector('#icon').classList.remove('hidden');

            const hourlyList = document.querySelector('#hourlyList');
            hourlyList.innerHTML = '';
            const currentHour = new Date().getHours();
            data.forecast.forecastday[0].hour.slice(currentHour, currentHour + 10).forEach(h => {
                hourlyList.innerHTML += `
                    <div class="flex flex-col items-center min-w-[40px]">
                        <span class="text-xs opacity-60">${h.time.split(' ')[1]}</span>
                        <img src="https:${h.condition.icon}" class="w-8 h-8 my-1">
                        <span class="font-medium">${Math.round(h.temp_c)}°</span>
                    </div>`;
            });

            const weeklyList = document.querySelector('#weeklyList');
            weeklyList.innerHTML = '';

            data.forecast.forecastday.forEach((day, index) => {
                const date = new Date(day.date);
                let dayName = date.toLocaleDateString('uz-UZ', { weekday: 'long' });
                if (index === 0) dayName = "Bugun";

                weeklyList.innerHTML += `
                    <div class="flex items-center justify-between">
                        <span class="w-24 text-sm capitalize font-light">${dayName}</span>
                        <img src="https:${day.day.condition.icon}" class="w-7 h-7">
                        <div class="flex items-center gap-3 w-32">
                            <span class="text-xs opacity-50 w-6">${Math.round(day.day.mintemp_c)}°</span>
                            <div class="flex-1 h-1 rounded-full bg-white/10 overflow-hidden relative">
                                <div class="absolute inset-0 temp-bar opacity-80 rounded-full"></div>
                            </div>
                            <span class="text-xs w-6 text-right">${Math.round(day.day.maxtemp_c)}°</span>
                        </div>
                    </div>`;
            });

            body.className = data.current.is_day ? 
                "min-h-screen flex items-center justify-center font-sans text-white p-4 bg-gradient-to-b from-[#2a5298] to-[#1e3c72] transition-all duration-1000" : 
                "min-h-screen flex items-center justify-center font-sans text-white p-4 bg-[#0a0b1e] transition-all duration-1000";
            
            input.value = "";
        })
        .catch(() => alert("Xatolik!"));
};

window.onload = () => updateWeather('Tashkent');
btn.onclick = () => updateWeather();
input.onkeypress = (e) => { if(e.key === 'Enter') updateWeather(); };