async function fun() {
  let response = await fetch("js/6.1-luigi.json");
  let data = response.json();
  return data;
}

fun()
  .then((resolve) => console.log(resolve))
  .catch((err) => console.log(err));

// console.log("1");
// console.log("2");
// console.log("3");

// async function fun() {
//   let response = await fetch("js/6.1-luigi.json");
//   let data = await response.json();
//   console.log("4", data);
//   response = await fetch("js/6.2-mario.json");
//   data = await response.json();
//   console.log("5", data);
//   response = await fetch("js/6.3-shoun.json");
//   data = await response.json();
//   console.log("6", data);
// }

// console.log("7");
// console.log("8");
// console.log("9");

// fun();

// // op=>
// // 1
// // 2
// // 3
// // 7
// // 8
// // 9
// // 4 (3) [{…}, {…}, {…}]
// // 5 (3) [{…}, {…}, {…}]
// // 6 (3) [{…}, {…}, {…}]
