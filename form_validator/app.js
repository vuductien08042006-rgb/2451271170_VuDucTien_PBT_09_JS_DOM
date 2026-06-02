const nameInput = document.getElementById("name");
const nameStatus = document.getElementById("nameStatus");

const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");

const passwordInput = document.getElementById("password");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

const confirmInput = document.getElementById("confirmPassword");
const confirmError = document.getElementById("confirmError");

const phoneInput = document.getElementById("phone");

const submitBtn = document.getElementById("submitBtn");

let nameValid = false;
let emailValid = false;
let passwordValid = false;
let confirmValid = false;

function checkForm(){
    submitBtn.disabled =
    !(nameValid &&
      emailValid &&
      passwordValid &&
      confirmValid);
}

nameInput.addEventListener("input",()=>{

    if(
        nameInput.value.length >= 2 &&
        nameInput.value.length <= 50
    ){
        nameStatus.textContent = "✅";
        nameValid = true;
    }
    else{
        nameStatus.textContent = "❌";
        nameValid = false;
    }

    checkForm();
});

emailInput.addEventListener("input",()=>{

    const regex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(regex.test(emailInput.value)){
        emailError.textContent = "";
        emailValid = true;
    }
    else{
        emailError.textContent =
        "Email không hợp lệ";
        emailValid = false;
    }

    checkForm();
});

passwordInput.addEventListener("input",()=>{

    const value = passwordInput.value;

    if(value.length < 8){

        strengthText.textContent = "Yếu";

        strengthBar.style.width = "33%";
        strengthBar.style.background = "red";

        passwordValid = false;
    }

    else if(
        /[A-Za-z]/.test(value) &&
        /\d/.test(value) &&
        !/[!@#$%^&*]/.test(value)
    ){

        strengthText.textContent =
        "Trung bình";

        strengthBar.style.width = "66%";
        strengthBar.style.background =
        "orange";

        passwordValid = true;
    }

    else if(
        /[A-Z]/.test(value) &&
        /[a-z]/.test(value) &&
        /\d/.test(value) &&
        /[!@#$%^&*]/.test(value)
    ){

        strengthText.textContent =
        "Mạnh";

        strengthBar.style.width = "100%";
        strengthBar.style.background =
        "green";

        passwordValid = true;
    }

    checkForm();
});

confirmInput.addEventListener("input",()=>{

    if(
        confirmInput.value ===
        passwordInput.value
    ){
        confirmError.textContent = "";
        confirmValid = true;
    }
    else{
        confirmError.textContent =
        "Password không khớp";
        confirmValid = false;
    }

    checkForm();
});

phoneInput.addEventListener("input",()=>{

    let value =
    phoneInput.value.replace(/\D/g,"");

    if(value.length > 10){
        value = value.slice(0,10);
    }

    let result = "";

    if(value.length > 0){
        result += value.slice(0,4);
    }

    if(value.length > 4){
        result += "-" +
        value.slice(4,7);
    }

    if(value.length > 7){
        result += "-" +
        value.slice(7,10);
    }

    phoneInput.value = result;
});

document
.getElementById("registerForm")
.addEventListener("submit",(e)=>{

    e.preventDefault();

    const modal =
    document.getElementById("modal");

    modal.style.display = "flex";

    modal.innerHTML = `
        <div class="modal-content">
            <h2>Đăng ký thành công</h2>
            <p>${nameInput.value}</p>
            <p>${emailInput.value}</p>
            <p>${phoneInput.value}</p>
            <button id="closeModal">
                Đóng
            </button>
        </div>
    `;

    document
    .getElementById("closeModal")
    .addEventListener("click",()=>{

        modal.style.display = "none";

    });

});