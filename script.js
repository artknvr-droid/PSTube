const searchInput = document.getElementById("searchInput");
const videoGrid = document.getElementById("videoGrid");

if (videoGrid) {
    const savedVideos = JSON.parse(localStorage.getItem("pstubeVideos") || "[]");

    savedVideos.forEach(function (video) {
        const card = document.createElement("a");
        card.className = "video";
        card.href = `watch.html?v=${encodeURIComponent(video.videoId)}&title=${encodeURIComponent(video.title)}`;
        card.style.color = "white";
        card.style.textDecoration = "none";

        const thumbnail = document.createElement("img");
        thumbnail.src = `https://img.youtube.com/vi/${encodeURIComponent(video.videoId)}/hqdefault.jpg`;
        thumbnail.alt = `Thumbnail for ${video.title}`;

        const heading = document.createElement("h3");
        heading.textContent = video.title;

        card.append(thumbnail, heading);
        videoGrid.appendChild(card);
    });
}

if (searchInput && videoGrid) {
    searchInput.addEventListener("input", function () {
        const search = searchInput.value.toLowerCase();
        const videos = videoGrid.querySelectorAll(".video");

        videos.forEach(function (video) {
            const heading = video.querySelector("h3");
            const title = heading ? heading.textContent.toLowerCase() : "";

            video.style.display = title.includes(search) ? "" : "none";
        });
    });
}
