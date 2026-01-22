function todos(resources, callback) {
  let request = new XMLHttpRequest();

  request.addEventListener("readystatechange", () => {
    if (request.readyState === 4 && request.status === 200) {
      let data = JSON.parse(request.responseText);
      callback(undefined, data);
    } else if (request.readyState === 4) {
      callback("error", undefined);
    }
  });

  request.open("GET", resources);
  request.send();
}

todos("js/6.1-luigi.json", (err, data) => {
  console.log(data);
  todos("js/6.2-mario.json", (err, data) => {
    console.log(data);
    todos("js/6.3-shoun.json", (err, data) => {
      console.log(data);
    });
  });
});
