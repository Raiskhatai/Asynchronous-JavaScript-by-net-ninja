function todos(resources) {
  return new Promise((resolve, reject) => {
    let request = new XMLHttpRequest();

    request.addEventListener("readystatechange", () => {
      if (request.readyState === 4 && request.status === 200) {
        let data = JSON.parse(request.responseText);
        resolve(data);
      } else if (request.readyState === 4) {
        reject("error");
      }
    });

    request.open("GET", resources);
    request.send();
  });
}

todos("js/6.1-luigi.json")
  .then((resolve) => {
    console.log(resolve);
    return todos("js/6.2-mario.json");
  })
  .then((resolve) => {
    console.log(resolve);
    return todos("js/6.3-shoun.json");
  })
  .then((resolve) => {
    console.log(resolve);
  })
  .catch((err) => {
    console.log(err);
  });
