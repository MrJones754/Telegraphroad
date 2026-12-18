/*async function sendData (data){

const formData = new FormData();

formData.append("name", "pomegranate");

const selection = await window.showOpenFilePicker();

if (selection.length >0 ){

const file =  await selection [0].getfile();
formData.append("file", file);
}

try {

const response = wait fetch("",{

method:"POST",
body: FormData,
});
console.log(await response.json())
}catch (e){

  console.error(e);
}
}

const send =document.querySelector("#send");
send.addEventListener("click", sendData);

const  document.querySelector("#userinfo");

async function SendData(){

const formData = new FormData(form);
}

*/

//välj första form
const form = document.querySelector("form");

async function getArtists() {
  const url = "https://www.theaudiodb.com/api/v1/json/123/";

  try {
    const data = await fetch(url);
    const response = await data.json;
  } catch (error) {
    console.log(error);
  }
  console.log(data);
  console.log(response);
}
getArtists();

async function getData(result) {
  const url = `https://www.theaudiodb.com/api/v1/json/123/search.php?s=${result}`;
  console.log(url);
  try {
    const response = await fetch(url);
    console.log(response);
    if (!response.ok) {
      throw new error("Response status: ${response.status}");
      console.log(response);
    }

    const result = await response.json();
    console.log("HERE", result);

    //ArtistBanner img//
    if (result) {
      console.log(result.artists[0]);
      const firstResult = result.artists[0];
      const artistHeader = document.createElement("img");
      artistHeader.src = firstResult.strArtistBanner;
      document.body.append(artistHeader);
    }

    // artist h1 //
    if (result) {
      console.log(result.artists[0]);
      const firstResult = result.artists[0];
      const strArtist = document.createElement("h1");
      strArtist.textContent = firstResult.strArtist;
      document.body.append(strArtist);
    }

    //artist bio p //
    if (result) {
      console.log(result.artists[0]);
      const firstResult = result.artists[0];
      const strBiography = document.createElement("p");
      strBiography.textContent = firstResult.strBiography;
      document.body.append(strBiography);
    }

    //artist  p //
    if (result) {
      console.log(result.artists[0]);
      const firstResult = result.artists[0];
      const strLabel = document.createElement("p");
      strLabel.textContent = firstResult.strLabel;
      document.body.append(strLabel);
    }

    //     for (const result of results) {
    //   const item = document.createElement("li");
    //   item.textContent = result;
    //   list.appendChild(item);
    // }
  } catch (error) {
    console.error(error.message);
  }
}
let artist = getArtists();
//lägg en event listener
form.addEventListener("submit", (event) => {
  console.log(event);
  event.preventDefault();
  const formData = new FormData(form);

  const artistName = formData.get("artist");
  artist = artistName;
  console.log(artistName);
  getData(artistName);
});

//getData();
