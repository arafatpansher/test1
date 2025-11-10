// //#1

// const regExp = /^\d+$/;

// const containsOnlyDigits = (str) => {
//   return regExp.test(str);
// };

// console.log(containsOnlyDigits("12345"));
// console.log(containsOnlyDigits("12a45"));

// //#2

// let count = 0;

// function startTimer() {
//   setInterval(() => {
//     count++;
//     console.log(`Прошла секунда (${count})`);
//   }, 1000);
// }

// startTimer();

// //#3

// const count = () => {
//   let i = 1;
//   const interval = setInterval(() => {
//     console.log(i);
//     i++;
//     if (i > 10) {
//       clearInterval(interval);
//     }
//   }, 1000);
// };

// // count();

// //#4

// const box = document.querySelector("#colorBox");

// box.addEventListener("click", () => {
//   box.classList.toggle("active");
// });
