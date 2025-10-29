const bodyPhoto = document.getElementById('photos')
const addPhoto = document.getElementById('addPhoto')
const newPhoto = document.getElementById('newPhoto')
bodyPhoto.addEventListener('click', (e) => {
    const element = e.target
    element.style.width = "500px"
})

addPhoto.addEventListener('click', (e) => {
    const ask = prompt("Write the URL of photo!")
    newPhoto.src = ask;
})

