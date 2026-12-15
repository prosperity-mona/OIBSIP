
const button = document.getElementById("convertBtn");

button.addEventListener("click", function() {

    const temperature = parseFloat(
        document.getElementById("temperature").value
    );

    const from = document.getElementById("fromUnit").value;
    const to = document.getElementById("toUnit").value;
    const result = document.getElementById("result");

    if (isNaN(temperature)) {
        result.textContent = "Please enter a temperature.";
        return;
    }

    let celsius;

    if (from === "celsius") {
        celsius = temperature;
    } else if (from === "fahrenheit") {
        celsius = (temperature - 32) * 5 / 9;
    } else {
        celsius = temperature - 273.15;
    }
    
    if (celsius < -273.15) {
    result.textContent =
        "Invalid temperature! Below absolute zero.";
    return;
    }
    let converted;

    if (to === "celsius") {
        converted = celsius;
    } else if (to === "fahrenheit") {
        converted = (celsius * 9 / 5) + 32;
    } else {
        converted = celsius + 273.15;
    }

    result.textContent = converted.toFixed(2) +
        " " + (to === "celsius" ? "°C" :
        to === "fahrenheit" ? "°F" : "K");
});
