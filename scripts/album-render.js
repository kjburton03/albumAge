export const renderAlbumsToDOM = (albumHTML) => {
    const albumList = document.getElementById('album-list');

    if (albumList) {
        albumList.innerHTML = albumHTML;
    } else {
        console.error('Album list element not found');
    }
};