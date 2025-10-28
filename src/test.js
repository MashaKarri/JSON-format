// Метод stringify() запаковує дані в рядок
const age = 18;
const films = ["Harry Potter", "Wednesday", "Twilight"];

const archiveAge = JSON.stringify(age);
console.log(typeof(archiveAge));

const archiveFilms = JSON.stringify(films);
console.log(typeof(archiveFilms));


// Метод parse() розпаковує дані з рядка
const parsedAge = JSON.parse(archiveAge);
console.log(parsedAge, typeof(parsedAge));

const parsedFilms = JSON.parse(archiveFilms);
console.log(parsedFilms, typeof(parsedFilms));