const API_KEY = "AIzaSyAnTmNmeCCsZX9A9su9oSeAH8SWMnaIw2Y";

async function searchMusic() {

    const query = document.getElementById("searchInput").value;

    if (!query) {
        alert("Artist yoki qo'shiq nomini kiriting");
        return;
    }

    const songs = document.querySelector(".songs");

    songs.innerHTML = "<h2>Loading...</h2>";

    const url =
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=12&q=${encodeURIComponent(query + " official music")}&key=${API_KEY}`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        songs.innerHTML = "";

        data.items.forEach(video => {

            const title = video.snippet.title;
            const channel = video.snippet.channelTitle;
            const image = video.snippet.thumbnails.high.url;
            const videoId = video.id.videoId;

          songs.innerHTML += `
    <div class="song-card">
        <img src="${image}">
        <h3>${title}</h3>
        <p>${channel}</p>

        <button onclick="playVideo('${videoId}')">
            ▶ Listen
        </button>

        <button onclick="saveFavorite('${title.replace(/'/g, "")}','${videoId}')">
            ❤️ Favorite
        </button>

    </div>
`;
        });

    } catch(error) {

        console.error(error);

        songs.innerHTML =
            "<h2>Xatolik yuz berdi</h2>";
    }
}

function playVideo(videoId) {

    document.getElementById("player").innerHTML = `
        <iframe
            width="100%"
            height="450"
            src="https://www.youtube.com/embed/${videoId}"
            frameborder="0"
            allowfullscreen>
        </iframe>
    `;
}
let favorites = [];

function saveFavorite(title, videoId) {

    favorites.push({
        title,
        videoId
    });

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

    alert("Favorites ga qo'shildi ❤️");
}

function showFavorites() {

    const songs = document.querySelector(".songs");

    const data =
        JSON.parse(localStorage.getItem("favorites")) || [];

    songs.innerHTML = "";

    data.forEach(song => {

        songs.innerHTML += `
            <div class="song-card">
                <h3>${song.title}</h3>

                <button onclick="playVideo('${song.videoId}')">
                    ▶ Play
                </button>
            </div>
        `;
    });
}

function showHome() {
    location.reload();
}
function toggleTheme() {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        localStorage.setItem("theme", "light");
    } else {
        localStorage.setItem("theme", "dark");
    }
}

window.addEventListener("load", () => {

    const theme = localStorage.getItem("theme");

    if (theme === "light") {
        document.body.classList.add("light-mode");
    }
});
const translations = {
    uz: {
        title: "🎵 TuneFinder",
        subtitle: "Haqiqiy musiqani toping",
        placeholder: "Artist yoki qo'shiq nomi",
        search: "Qidirish"
    },

    ru: {
        title: "🎵 TuneFinder",
        subtitle: "Найдите настоящую музыку",
        placeholder: "Имя артиста или песни",
        search: "Поиск"
    }
};

function changeLanguage() {

    const lang =
        document.getElementById("language").value;

    localStorage.setItem("language", lang);

    document.querySelector("h1").textContent =
        translations[lang].title;

    document.querySelector(".subtitle").textContent =
        translations[lang].subtitle;

    document.getElementById("searchInput")
        .placeholder =
        translations[lang].placeholder;

    document.getElementById("searchBtn")
        .textContent =
        translations[lang].search;
}

window.addEventListener("load", () => {

    const lang =
        localStorage.getItem("language") || "uz";

    document.getElementById("language").value = lang;

    changeLanguage();
});