const movies = [
    { name: "Titan A.E.", durationInMinutes: 130 },
    { name: "Nightmare before Christmas", durationInMinutes: 225 },
    { name: "Inception", durationInMinutes: 165 },
    { name: "The Lord of the Rings", durationInMinutes: 967 },
    { name: "Star Wars: A New Hope", durationInMinutes: 214 },
    { name: "Terminator", durationInMinutes: 140 },
];
let peliPeq = [];
let peliMed= [];
let peliGran = [];

for(let i = 0;i<movies.length;i++){
    if (movies[i].durationInMinutes<=100){
        peliPeq.push(movies[i])
    }
    else if (movies[i].durationInMinutes>100 && movies[i].durationInMinutes< 200){
        peliMed.push(movies[i])
    }
    else if (movies[i].durationInMinutes>200){
        peliGran.push(movies[i])
    }
    console.log(movies[i])
}
console.log("Peliculas pequeñas:" + peliPeq);
console.log(peliPeq)
console.log("Peliculas medianas:");
console.log(peliMed)
console.log("Peliculas grandes:" + peliGran);
console.log(peliGran)
