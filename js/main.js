"use strict";

/*Створи об'єкт, що описує автомобіль (виробник, модель, рік випуску,
середня швидкість, обсяг паливного баку, середня витрата палива на 100 км., водії),
і наступні методи для роботи з цим об'єктом:

- Метод, який виводить на екран інформацію про автомобіль.
- Додавання ім’я водія у список
- Перевірка водія на наявність його ім’я у списку
- Підрахунок необхідного часу та кількості палива для подолання переданої
відстані з середньою швидкістю. Враховуй, що через кожні 4 години дороги
водієві необхідно робити перерву на 1 годину.*/

const favoriteCar = {
  brand: "Audi",
  model: "A8",
  year: 2026,
  avgSpeed: 125,
  fuelTank: 90,
  fuelConsumption: 10,
  drivers: "Natalie, Andrew",

  showInfo() {
    console.log(`--- Інформація про автомобіль ---`);
    console.log(
      `Виробник: ${this.brand}, Модель: ${this.model}, Рік: ${this.year}`,
    );
    console.log(
      `Швидкість: ${this.avgSpeed} км/год, Бак: ${this.fuelTank}л, Витрата: ${this.fuelConsumption}л/100км`,
    );
    console.log(`Водії: ${this.drivers}`);
    console.log(`---------------------------------`);
  },

  hasDriver(name) {
    return this.drivers.includes(name);
  },

  calculateTrip(distance) {
    
    const fuelNeeded = (distance / 100) * this.fuelConsumption;

    
    let pureTime = distance / this.avgSpeed;
    let breaks = Math.floor(pureTime / 4); 

    if (pureTime % 4 === 0 && breaks > 0) breaks--;

    const totalTime = pureTime + breaks;

    return {
      time: totalTime.toFixed(2),
      fuel: fuelNeeded.toFixed(2),
    };
  },
};

favoriteCar.showInfo();

favoriteCar.drivers += ", Roma";
console.log(favoriteCar);
console.log(`Чи є водій Roma у списку? ${favoriteCar.hasDriver("Roma") ? "Так" : "Ні"}`);

const trip = favoriteCar.calculateTrip(600);
console.log(`Для 600 км потрібно ${trip.time} год. та ${trip.fuel} л. палива.`);



/*Створити об'єкт, що описує час (години, хвилини, секунди), і такі функції для роботи з цим об'єктом:
Для виведення часу на екран.
Зміни часу на передану кількість секунд.
Зміни часу на передану кількість хвилин.
Зміни часу на передану кількість годин.
Враховуйте, що в останніх 3-х функціях, при зміні однієї частини часу, може змінитися і інша
Наприклад: якщо до часу «20:59:45» додати 30 секунд, то повинно вийти «21:00:15», а не «20:59:75».
Також потрібно передбачити можливість того що користувач може передати 150 секунд, або 75 хвилин.*/


const time = {
    hours: 22,
    minutes: 8,
    seconds: 22,

    displayTime() {
        const h = String(this.hours).padStart(2, '0');
        const m = String(this.minutes).padStart(2, '0');
        const s = String(this.seconds).padStart(2, '0');
        console.log(`${h}:${m}:${s}`);
    },
    
    normalize() {
        let totalSeconds = this.hours * 3600 + this.minutes * 60 + this.seconds;        
        
        if (totalSeconds < 0) totalSeconds = 0;

        this.hours = Math.floor(totalSeconds / 3600) % 24;
        this.minutes = Math.floor((totalSeconds % 3600) / 60);
        this.seconds = totalSeconds % 60;
    },
    
    addSeconds(s) {
        this.seconds += s;
        this.normalize();
    },
    
    addMinutes(m) {
        this.minutes += m;
        this.normalize();
    },
    
    addHours(h) {
        this.hours += h;
        this.normalize();
    }
};

console.log("Початковий час:");
time.displayTime();

console.log("Додаємо 15 секунд:");
time.addSeconds(15);
time.displayTime();

console.log("Додаємо 35 хвилин:");
time.addMinutes(35);
time.displayTime();

console.log("Додаємо 8 годин:");
time.addHours(8);
time.displayTime();