// status server ka "response number hota hai" jo batata hai request successful hui ya nahi.

// status   //code	                //Meaning
//200       //OK                    //Sab sahi, data mil gaya ✅
//201       //Created               //Naya data create ho gaya
//400       //Bad Request               // Request galat thi
//401       //Unauthorized Login        // permission nahi
//403       //Forbidden                     //	Access mana hai
//404       //Not Found                     //	URL / data nahi mila
//500       //Server                    // Error	Server me problem

let request = new XMLHttpRequest();

request.addEventListener("readystatechange", () => {
  if (request.readyState == 4 && request.status == 200) {
    console.log(request.responseText);
    // {
    //  "userId": 1,
    //  "id": 1,
    //  "title": "delectus aut autem",
    //  "completed": false
    //}
  } else if(request.readyState===4){
    console.log("status 200 nhi");
  }
});
request.open("GET", "https://jsonplaceholder.typicode.com/todos/1");
request.send();

console.log("asynchronous");
