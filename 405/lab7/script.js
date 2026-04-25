const ACCESS_KEY = "rHTzPOXntLjOi5NR_xkNWrp-yCv2XOJxzb8v_E6CLpA";
const url = "https://api.unsplash.com/search/photos";

function displayImages(data) {
  const container = document.getElementById("images");
  container.innerHTML = "";

  data.results.forEach(function (img) {
    const image = document.createElement("img");
    image.src = img.urls.small;
    container.appendChild(image);
  });
}

function searchXHR() {
  const query = document.getElementById("search").value;

  const xhr = new XMLHttpRequest();
  xhr.open("GET", url + "?query=" + query);
  xhr.setRequestHeader("Authorization", "Client-ID " + ACCESS_KEY);

  xhr.onload = function () {
    if (xhr.status === 200) {
      const data = JSON.parse(xhr.responseText);
      displayImages(data);
    } else {
      console.log(xhr.responseText);
    }
  };

  xhr.send();
}

function searchFetch() {
  const query = document.getElementById("search").value;

  fetch(url + "?query=" + query, {
    headers: {
      Authorization: "Client-ID " + ACCESS_KEY
    }
  })
    .then(function (res) {
      return res.json();
    })
    .then(function (data) {
      displayImages(data);
    })
    .catch(function (err) {
      console.log(err);
    });
}

async function searchAsync() {
  const query = document.getElementById("search").value;

  try {
    const res = await fetch(url + "?query=" + query, {
      headers: {
        Authorization: "Client-ID " + ACCESS_KEY
      }
    });

    const data = await res.json();
    displayImages(data);
  } catch (err) {
    console.log(err);
  }
}