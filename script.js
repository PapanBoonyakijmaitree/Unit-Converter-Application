function temperature() {
    const celsius = document.getElementById('celsius').value; 
    if (celsius !== "") {
        const fahrenheit = (parseFloat(celsius) * 9/5) + 32;
        document.getElementById('fahrenheit').value = fahrenheit.toFixed(2);
    }
}

function weight() {
    const kilo = document.getElementById('kilo').value;
    if (kilo !== "") {
        const lbs = parseFloat(kilo) * 2.2;
        document.getElementById('pounds').value = lbs.toFixed(2);
    }
}

function distance() {
    const km = document.getElementById('km').value;
    if (km !== "") {
        const miles = parseFloat(km) * 0.62137;
        document.getElementById('miles').value = miles.toFixed(2); 
    }
}