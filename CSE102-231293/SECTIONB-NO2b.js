function categorizeTemperature(temp) {
    if (temp <= 19) {
        return "cold";
    } else if (temp >= 20 && temp < 28) { 
        return "warm";
    } else {
        return "hot";
    }
}