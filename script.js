"use strict"; 

const convertCtoF = function(celsius){
  // formular for converting celsius to fahrenheit 
  const fahrenheit = celsius * (9/5) + 32

  return fahrenheit; 

}

let result = convertCtoF(0); 
console.log(result);
result = convertCtoF(-30)
console.log(result);
result = convertCtoF(-10)
console.log(result);
result = convertCtoF(0)
console.log(result);
result = convertCtoF(20)
console.log(result);
result = convertCtoF(30)
console.log(result);