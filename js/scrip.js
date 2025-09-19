$(document).ready(function () {
    $('#btn').click(function () {
        var city = $('.inputCity').val();
        alert("Ciudad de " + city);
        const apiKey = 'eabab65e54b94dd09c0223613251109';
        const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&lang=es`;

            $.getJSON(url, function(data){
                saveCache(data);
               buildHtml();
               bgcolor(data);
                
            }).fail(function(){
                $("#container").html('<p>No se encontró la ciudad. Intenta otra vez.</p>');
            });
        })

        function saveCache(data) {
            localStorage.setItem('locationName', data.location.name);
            localStorage.setItem('country', data.location.country);
            localStorage.setItem('currentTemp', data.current.temp_c);
            localStorage.setItem('currentCondition', data.current.condition.text);
            localStorage.setItem('currentHumidity', data.current.humidity);
            localStorage.setItem('wind', data.current.wind_kph);
            localStorage.setItem('isDay', data.current.is_day);
            localStorage.setItem('conditionText', data.current.condition.text);
            localStorage.setItem('img src=', data.current.condition.icon + 'Icono del clima');
        }

        function buildHtml() {

            var htmlClima = "";
                htmlClima += `<div class="city-name">${localStorage.getItem("locationName")}, ${localStorage.getItem("country")}</div>`;
                htmlClima += `<div class="temp">${localStorage.getItem("currentTemp")}°C</div>`;
                htmlClima += `<div class="condition">${localStorage.getItem("currentCondition")}</div>`;
                htmlClima += `<div>Humedad: ${localStorage.getItem("currentHuminity")}%</div>`;
                htmlClima += `<div>Viento: ${localStorage.getItem("wind")} km/h</div>`;
                $("#container").html(htmlClima);
        }

        function bgcolor(data) {
            $('body').removeClass('day-bg night-bg rain-bg cloud-bg storm-bg snow-bg');

            const condition = data.current.condition.text.toLowerCase();
                
            if (condition.includes('lluvia')) {
                    $('body').addClass('rain-bg');
                } else if (condition.includes('nieve')) {
                    $('body').addClass('snow-bg');
                } else if (condition.includes('tormenta')) {
                    $('body').addClass('storm-bg');
                } else if (condition.includes('nublado') || condition.includes('nuboso')) {
                    $('body').addClass('cloud-bg');
                } else if (data.current.is_day) {
                    $('body').addClass('day-bg');
                } else {
                    $('body').addClass('night-bg');
                }
        }
});