const singers = [
  {
    name: "Khalid",
    dob: "2/11/1998",
    bestSongs: "Location, Young Dumb & Broke",
  },
  {
    name: "Alex Warren",
    dob: "09/18/2000",
    bestSongs: "Chasing Shadows, Headlights",
  },
  {
    name: "Jessie Murph",
    dob: "09/22/2004",
    bestSongs: "Wild Ones, Heartbroken",
  },
  {
    name: "Kane Brown",
    dob: "10/21/1993",
    bestSongs: "Heaven, What Ifs",
  },
  {
    name: "Morgan Wallen",
    dob: "05/13/1993",
    bestSongs: "Whiskey Glasses, Sand In My Boots",
  },
];

window.onload = function () {
  const tbody = document.querySelector("#singer-table tbody");
  singers.forEach((singer) => {
    const row = document.createElement("tr");
    row.innerHTML = `
            <td>${singer.name}</td>
            <td>${singer.dob}</td>
            <td>${singer.bestSongs}</td>
        `;
    tbody.appendChild(row);
  });
};
