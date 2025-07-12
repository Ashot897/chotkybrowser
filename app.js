const formEl = document.getElementById("search-form")
const inputEl = document.getElementById("keyword")
const results = document.getElementById("results")
const moreEl = document.getElementById("show-more")
const moreBlyatEl = document.getElementById("show-more-blyat")
const accessKey = "9WsGBM6jRzg_ipFq8yfHasFyGCBPXC40PvMJolCUYVo"
let page = 1
moreBlyatEl.style.display = "none"

formEl.onsubmit = (event) => {
    event.preventDefault()
    moreBlyatEl.style.display = "flex"
    results.innerHTML = ""
    page = 1
    fetchImage()
}

moreEl.addEventListener("click", (event) => {
    event.preventDefault()
    page++
    fetchImage()
})

async function fetchImage() {
    const inputData = inputEl.value
    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${inputData}&client_id=${accessKey}`
    const response = await fetch(url)
    const data = await response.json()

    for (const item of data.results) {
        const cardEl = document.createElement("div")
        cardEl.classList.add("result-card")

        const imageEl = document.createElement("img")
        imageEl.classList.add("card-image")
        imageEl.setAttribute("src", item.urls.regular)

        const aEl = document.createElement("a")
        aEl.classList.add("card-description")
        aEl.innerText = item.alt_description
        aEl.setAttribute("href", item.links.html)
        aEl.setAttribute("target", "_blank")

        cardEl.append(imageEl)
        cardEl.append(aEl)
        results.append(cardEl)
    }
}