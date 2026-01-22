async function fun() {
  let response = await fetch("js/6.3-shoun.json");
  if ((response.status != 200)) {
    throw new Error("cannot fetch the data");
  }

  let data = await response.json();
  return data;
}

fun()
  .then((resolve) => console.log(resolve))
  .catch((reject) => console.log("error aayi hey", reject));
