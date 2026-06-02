const images = [
    "https://picsum.photos/id/1015/700/450",
    "https://picsum.photos/id/1016/700/450",
    "https://picsum.photos/id/1018/700/450",
    "https://picsum.photos/id/1020/700/450",
    "https://picsum.photos/id/1024/700/450",
    "https://picsum.photos/id/1025/700/450",
    "https://picsum.photos/id/1035/700/450",
    "https://picsum.photos/id/1040/700/450",
    "https://picsum.photos/id/1050/700/450"
];

const commands = [
    "Next Image",
    "Previous Image",
    "Play Slideshow",
    "Pause Slideshow",
    "Open Modal",
    "Close Modal"
];

let currentIndex = 0;
let playing = false;
let timer = null;

const mainImage = document.getElementById("mainImage");
const counter = document.getElementById("counter");
const thumbnails = document.getElementById("thumbnails");

const modal = document.getElementById("modal");
const modalImage = document.getElementById("modalImage");

const palette = document.getElementById("palette");
const commandInput = document.getElementById("commandInput");
const commandList = document.getElementById("commandList");

function renderImage(){

    mainImage.src = images[currentIndex];

    counter.textContent =
        `${currentIndex + 1}/${images.length}`;

    document
        .querySelectorAll(".thumbnail")
        .forEach((img,index)=>{

            img.classList.toggle(
                "active",
                index === currentIndex
            );

        });
}

function nextImage(){

    currentIndex++;

    if(currentIndex >= images.length){
        currentIndex = 0;
    }

    renderImage();
}

function prevImage(){

    currentIndex--;

    if(currentIndex < 0){
        currentIndex = images.length - 1;
    }

    renderImage();
}

function openModal(){

    modal.style.display = "flex";

    modalImage.src =
        images[currentIndex];
}

function closeModal(){

    modal.style.display = "none";
}

function playSlide(){

    timer = setInterval(
        nextImage,
        2000
    );

    playing = true;
}

function stopSlide(){

    clearInterval(timer);

    playing = false;
}

function toggleSlide(){

    if(playing){
        stopSlide();
    }
    else{
        playSlide();
    }
}

function renderThumbnails(){

    images.forEach((src,index)=>{

        const img =
            document.createElement("img");

        img.src = src;

        img.className =
            "thumbnail";

        img.tabIndex = 0;

        img.setAttribute(
            "aria-label",
            "Thumbnail " + (index+1)
        );

        img.addEventListener(
            "click",
            ()=>{

                currentIndex = index;

                renderImage();

            }
        );

        thumbnails.appendChild(img);

    });
}

function renderCommands(keyword){

    commandList.innerHTML = "";

    commands
        .filter(cmd =>
            cmd.toLowerCase()
            .includes(
                keyword.toLowerCase()
            )
        )
        .forEach(cmd=>{

            const li =
                document.createElement("li");

            li.textContent = cmd;

            li.tabIndex = 0;

            li.addEventListener(
                "click",
                ()=>executeCommand(cmd)
            );

            commandList.appendChild(li);

        });
}

function executeCommand(cmd){

    if(cmd==="Next Image"){
        nextImage();
    }

    if(cmd==="Previous Image"){
        prevImage();
    }

    if(cmd==="Play Slideshow"){
        playSlide();
    }

    if(cmd==="Pause Slideshow"){
        stopSlide();
    }

    if(cmd==="Open Modal"){
        openModal();
    }

    if(cmd==="Close Modal"){
        closeModal();
    }

    palette.style.display =
        "none";
}

document.addEventListener(
    "keydown",
    e=>{

        if(
            e.ctrlKey &&
            e.key.toLowerCase()==="k"
        ){

            e.preventDefault();

            palette.style.display =
                "flex";

            commandInput.focus();

            renderCommands("");
        }

        if(e.key==="ArrowRight"){
            nextImage();
        }

        if(e.key==="ArrowLeft"){
            prevImage();
        }

        if(e.key==="Escape"){

            closeModal();

            palette.style.display =
                "none";
        }

        if(e.key===" "){

            e.preventDefault();

            toggleSlide();
        }

        if(
            e.key>="1" &&
            e.key<="9"
        ){

            currentIndex =
                Number(e.key)-1;

            renderImage();
        }
    }
);

mainImage.addEventListener(
    "click",
    openModal
);

modal.addEventListener(
    "click",
    closeModal
);

commandInput.addEventListener(
    "input",
    e=>{

        renderCommands(
            e.target.value
        );

    }
);

commandInput.addEventListener(
    "keydown",
    e=>{

        if(
            e.key==="Enter"
        ){

            const first =
                commandList
                .querySelector("li");

            if(first){

                executeCommand(
                    first.textContent
                );
            }
        }
    }
);

renderThumbnails();
renderImage();