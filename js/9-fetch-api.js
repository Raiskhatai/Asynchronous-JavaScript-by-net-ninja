// Fetch JavaScript ka modern keyword / function hai jisse hum server se data mangate (GET) ya server ko data bhejte (POST, PUT, DELETE) hain.
// Ye asynchronous hota hai, matlab background me kaam karta hai aur page freeze nahi hota.

fetch("js/6.1-luigi.json")
  .then((result) => {
    console.log(result);
    return result.json();
  })
  .then((result) => {
    console.log(result);
  })
  .catch((reject) => {
    console.log("REJECTED",reject);
  });
