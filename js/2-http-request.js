// XMLHttpRequest (XHR) JavaScript ka ek built-in object hota hai jiska use hum browser se server ke saath data send/receive karne ke liye karte hain — page reload kiye bina.

let request = new XMLHttpRequest();

// readystatechange ek event hota hai jo XMLHttpRequest (XHR) object me tab fire hota hai jab request ka state change hota hai.
request.addEventListener("readystatechange", () => {
  console.log(request, request.readyState);
});

// 0 to 5 state :
// 0	UNSENT	Request bani hi nahi
// 1	OPENED	open() call ho chuka
// 2	HEADERS_RECEIVED	Server se response headers aa gaye
// 3	LOADING	Data aa raha hai
// 4	DONE	Request complete

// open() server ke saath connection ready karta hai, lekin data abhi send nahi karta
// 1=> Request type
// GET (data lena)
// POST (data bhejna)
// 2=> URL / Server address
// Jahan request bhejni hai
// 3=> Async ya Sync
// true => asynchronous (recommended)
// false => synchronous (page freeze ho sakta hai)
request.open("GET", "https://jsonplaceholder.typicode.com/todos/1","true");

// send() ek XMLHttpRequest method hai jo configured HTTP request ko server tak bhejta hai.
request.send();

console.log(request);
