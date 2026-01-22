function todos(callback) {
  let request = new XMLHttpRequest();

  request.addEventListener("readystatechange", () => {
      if (request.readyState === 4 && request.status === 200) {
          let data = JSON.parse(request.responseText);
          callback(undefined, data);
        } else if (request.readyState === 4) {
            callback("error", undefined);
        }
    });

    request.open("GET", "js/5-todos.json");
    request.send();
}

todos((err, data) => {
  console.log("callback fired");
  if (err) {
    console.log(err);
  } else {
    console.log(data);
  }
});
