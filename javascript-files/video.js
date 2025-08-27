// example how a object stored in file.
const cardDemo = {
    "category_id": "1001",
    "video_id": "aaab",
    "thumbnail": "https://i.ibb.co/QPNzYVy/moonlight.jpg",
    "title": "Midnight Serenade",
    "authors": [
        {
            "profile_picture": "https://i.ibb.co/fDbPv7h/Noha.jpg",
            "profile_name": "Noah Walker",
            "verified": false
        }
    ],
    "others": {
        "views": "543K",
        "posted_date": ""
    },
    "description": "'Midnight Serenade' by Noah Walker is a soulful journey into the depths of the night, capturing the mystique and allure of a moonlit evening. With 543K views, this song brings together tender melodies and evocative lyrics, making it a favorite among listeners seeking a contemplative yet uplifting experience. Immerse yourself in this musical masterpiece and feel the calm embrace of the night."
}


// create loadCategories
const loadCategories = () => {
    // fetch the data
    fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
        .then(res => res.json())
        .then(data => displayCategories(data.categories))
        .catch(error => console.log(error));
}

// create displayCategories
const displayCategories = (data) => {
    // add data in html
    // 1. get the container
    const categoriesContainer = document.getElementById("categories");
    data.forEach( item => {
        // console.log(item);
        // create a button container
        const buttonContainer = document.createElement("div");
        buttonContainer.innerHTML = `
            <button id='btn-${item.category_id}' onclick="loadCategoryVideos(${item.category_id})" class="btn btn-group">
                ${item.category}
            </button>
        `
        categoriesContainer.append(buttonContainer);
    });
}


// remove activeness of all buttons
const removeActiveness = () => {
    const buttonGroup = document.getElementsByClassName("btn-group");
    for (const button of buttonGroup) {
        button.classList.remove("active");
    }
}

const loadCategoryVideos = (id) => {
    // fetch data by category id
    fetch(`https://openapi.programming-hero.com/api/phero-tube/category/${id}`)
        .then(res => res.json())
        .then(data => {
            // first remove activeness by group 
            removeActiveness();
            // finally add activeness by id
            const activeButton = document.getElementById(`btn-${id}`);
            activeButton.classList.add("active")
            displayVideos(data.category);
        })
        .catch(error => console.log(error))
}



// create loadViedoes
const loadVideos = (searchTitle = "") => {
    // fetch the viedoes
    const url = `https://openapi.programming-hero.com/api/phero-tube/videos?title=${searchTitle}`;
    fetch(url)
        .then(res => res.json())
        .then(data => displayVideos(data.videos))
        .catch(error => console.log(error));
}


// display viedoes
const displayVideos = (videos) => {
    // get the viedo container
    const videoContainer = document.getElementById("videos");
    videoContainer.innerText = '';

    // if the videos array is empty then
    if (videos.length === 0) {
        videoContainer.classList.remove("grid");
        videoContainer.innerHTML = `
            <div class="min-h-[400px] flex flex-col justify-center items-center gap-5">
                <img src="assets/Icon.png"/>
                <h1 class="text-2xl font-bold text-center text-gray-600">Oops!! Sorry, There is no<br>content here</h1>
            </div>
        `;
        return;
    }
    // if the array is not empty
    else {
        videoContainer.classList.add("grid")
    }


    videos.forEach(video => {
        const card = document.createElement("div");
        card.classList = "card bg-base-100";
        card.innerHTML = `
            <figure class="relative">
                <img class="h-[200px] object-cover w-full" src="${video.thumbnail}" alt="Shoes" />
                ${
                    video.others.posted_date?.length === 0 ? '' : `<span class="absolute text-xsP text-white bg-black bottom-2 right-2 p-1 rounded">${convertTime(video.others.posted_date)}</span>`
                }
            </figure>
            <div class="flex flex-col gap-3"> 
                <div class="px-0 py-5 flex gap-5">
                    <div class="h-10 w-10">
                        <img class="h-full w-full object-cover rounded-full" src="${video.authors[0].profile_picture}"/>
                    </div>
                    <div>
                        <h1 class="text-xl font-bold">${video.title}</h1>
                        <div class="flex gap-2">
                            <p class="text-gray-400">${video.authors[0].profile_name}</p>
                            ${
                                video.authors[0].verified == true ? '<img class="h-5" src="https://cdn-icons-png.flaticon.com/128/7641/7641727.png"/>' : ''
                            }
                        </div>
                        <p class="text-gray-400 text-md">${video.others.views} views</p>
                    </div>
                </div>
                <div>
                    <button onclick="loadVideoDetails('${video.video_id}')" class="btn btn-info px-5 text-white">Details</button>
                </div>
            </div>
            
        `;
        videoContainer.appendChild(card);
    });
}

// load viedo details
const loadVideoDetails = async(video_id) => {
    const url = `https://openapi.programming-hero.com/api/phero-tube/video/${video_id}`;
    const res = await fetch(url);
    const data = await res.json();
    // console.log(data.video.description);
    displayVideoDetails(data.video);
}


// display video details by modal
const displayVideoDetails = (video) => {
    const modalContainer = document.getElementById("modalPatro");
    modalContainer.innerHTML = "";
    modalContainer.innerHTML = `
        <div class="flex flex-col gap-3">
            <img class="border border-gray-200 rounded" src="${video.thumbnail}"/>
            <p class="border border-gray-200 bg-teal-100 p-5 rounded">${video.description}</p>
        </div>
        <div class="modal-action">
        <form method="dialog">
            <!-- if there is a button in form, it will close the modal -->
            <button class="btn btn-soft btn-primary">Close</button>
        </form>
        </div>
    `;

    document.getElementById("customModal").showModal();
}

// load videos by search field value
document.getElementById("searchField").addEventListener("keyup", (event) => {
    loadVideos(event.target.value);
});

loadCategories()
loadVideos();