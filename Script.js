// //Exercice1


// const Liste =[11,34,22,76,31,12,29]
// let indexpair=[];
// let indeximpair=[];

// for(let i=0; i<Liste.length; i++){
//     if(Liste[i] % 2== 0){
//         indexpair.push(Liste[i]);
//     }
//     else{
//         indeximpair.push(Liste[i])
//     }
// }

// console.log(indexpair);
// console.log(indeximpair);

//Exercice2:

// const voiture1 = { 
// marque: "Renault", 
// modele: "Clio", 
// prix: 13000 
// }; 

// const voiture2 = { 
// marque: "Renault", 
// modele: "Megane", 
// prix: 18000 
// };

// if(voiture1.prix > voiture2.prix){
//     console.log(" la voiture la plus chère est : " + voiture1.marque, voiture1.modele)
// }
// else{
//     console.log(" la voiture la plus chère est : " + voiture2.marque, voiture2.modele)
// }

//Exercice 3
// const tableau50 = [ 
// 523, 12, 87, 432, 234, 91, 678, 45, 234, 12, 
// 876, 34, 210, 56, 789, 123, 345, 987, 54, 321, 
// 432, 210, 654, 76, 89, 12, 98, 765, 234, 567, 
// 890, 12, 345, 678, 901, 234, 567, 123, 876, 543, 
// 12, 345, 678, 234, 567, 89, 90, 123, 456, 789
// ];

// let max = tableau50[0];



//     for(let i=1; i<tableau50.length; i++){
//         if (tableau50[i] > max) {
//            max = tableau50[i];
//         }
        
// }
//      console.log("Le plus grand nombre est :", max);


//Exercice 4 

// let multiples6 = [];

// for (let i = 0; i < tableau50.length; i++) {
//   if (tableau50[i] % 6 == 0) {
//     multiples6.push(tableau50[i]);
//   }
  
// }
// console.log(multiples6);

//Exercice5

// function multiplesDe(tab, n) {
//   let resultat = [];

//   for (let i =0; i <tab.length; i++) {
//     if (tab[i] % n == 0) {
//       resultat.push(tab[i]);
//     }
//   }

//   return resultat;
// }

// const result = multiplesDe(tableau50, 6);
// console.log(result);


// //Exercice 6(Bonus)

// const phrase = "Bonjour à tous, et bon courage";
// let resultat = "";
// let voyelles = "aeiouyAEIOUY";

// for (let i = 0; i < phrase.length; i++) {
//   if (voyelles.includes(phrase[i])) {
//     resultat += "*";
//   } else {
//     resultat += phrase[i];
//   }
// }

// console.log(resultat);






