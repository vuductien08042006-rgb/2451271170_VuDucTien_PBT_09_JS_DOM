const images = [
    "https://picsum.photos/id/1015/600/400",
    "https://picsum.photos/id/1016/600/400",
    "https://picsum.photos/id/1018/600/400",
    "https://picsum.photos/id/1020/600/400",
    "https://picsum.photos/id/1024/600/400",
    "https://picsum.photos/id/1025/600/400",
    "https://picsum.photos/id/1035/600/400",
    "https://picsum.photos/id/1040/600/400",
    "https://picsum.photos/id/1050/600/400"
];

const commands = [
    "Open Gallery",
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

const mainImage =
document.getElementById("mainImage");

const modal =
document.getElementById("modal");

const modalImage =
document.getElementById("modalImage");

const palette =
document.getElementById("palette");

const commandInput =
document.getElementById("commandInput");

const commandList =
document.getElementById("commandList");

function showImage(){
    mainImage.src =
    images[currentIndex];
}

function nextImage(){
    currentIndex++;

    if(currentIndex >= images.length){
        currentIndex = 0;
    }

    showImage();
}

function prevImage(){
    currentIndex--;

    if(currentIndex < 0){
        currentIndex =
        images.length - 1;
    }

    showImage();
}

function startSlide(){

    timer = setInterval(()=>{
        nextImage();
    },2000);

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
        startSlide();
    }
}

function openModal(){

    modal.style.display = "flex";

    modalImage.src =
    images[currentIndex];
}

function closeModal(){

    modal.style.display = "none";
}

function renderCommands(keyword){

    commandList.innerHTML = "";

    commands
    .filter(cmd =>
        cmd
        .toLowerCase()
        .includes(
            keyword.toLowerCase()
        )
    )
    .forEach(cmd => {

        const li =
        document.createElement("li");

        li.textContent = cmd;

        commandList.appendChild(li);
    });
}

document.addEventListener(
"keydown",
e => {

    if(
        e.ctrlKey &&
        e.key.toLowerCase() === "k"
    ){
        e.preventDefault();

        palette.style.display =
        "flex";

        commandInput.focus();

        renderCommands("");
    }

    if(e.key === "ArrowRight"){
        nextImage();
    }

    if(e.key === "ArrowLeft"){
        prevImage();
    }

    if(e.key === " "){
        e.preventDefault();
        toggleSlide();
    }

    if(e.key === "Escape"){
        closeModal();
        palette.style.display =
        "none";
    }

    if(
        e.key >= "1" &&
        e.key <= "9"
    ){

        currentIndex =
        Number(e.key) - 1;

        showImage();
    }
});

mainImage.addEventListener(
"click",
openModal
);

commandInput.addEventListener(
"input",
e => {

    renderCommands(
        e.target.value
    );

});

commandInput.addEventListener(
"keydown",
e => {

    if(
        e.key === "Enter"
    ){

        alert(
            "Selected: " +
            commandInput.value
        );

        palette.style.display =
        "none";
    }

});

showImage();