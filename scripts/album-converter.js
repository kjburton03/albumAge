import { albums } from "./album-data.js";

export const generateAlbumsHTML = () => {
    let albumHTML = '';

    for (const album of albums) {
        albumHTML += `
            <article class="movie">
                <img src="${album.poster}" alt="${album.name} poster" class="movie-poster">
                <h2 class="movie-title">${album.name}</h2>
                <p class="movie-description">${album.description}</p>
            </article>
        `;
    }
    return albumHTML
};