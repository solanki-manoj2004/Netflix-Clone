// for language change
const language = document.getElementById("language");
const title = document.getElementById("title");
const price = document.getElementById("price");

const info = document.getElementById("info");
language.addEventListener("change",function(){
    if(language.value == "hi"){
        title.textContent = "अनलिमिटेड फ़िल्में, टीवी शो और बहुत कुछ";
        price.textContent = "₹149 से शुरू। कभी भी रद्द करें।";
        info.textContent =
            "देखने के लिए तैयार हैं? अपनी सदस्यता शुरू करने या फिर से शुरू करने के लिए अपना ईमेल दर्ज करें।";


    }
    else{
        title.textContent =
            "Unlimited movies, TV shows and more";

        price.textContent =
            "Starts at ₹149. Cancel at any time.";

        info.textContent =
            "Ready to watch? Enter your email to create or restart your membership.";


    }
});

// for checking valid email or not

const email = document.getElementById("gmail");
const button =  document.getElementById("start");
const message = document.getElementById("message");
button.addEventListener("click",function(){
    const userEmail = email.value.trim();

    const emailPattern =
    /\S+@\S+\.\S+/;

    if(userEmail === ""){
        message.textContent = "Please enter your email.";
         message.style.color = "red";
    }
    else if(!emailPattern.test(userEmail)){
         message.textContent =
        "Please enter a valid email.";

        message.style.color = "red";

    }
     else
    {
        message.textContent =
        "Redirecting...";

        message.style.color = "lightgreen";
    }

});

// scrool button
const scrollContainer =
document.getElementById("movie-scroll");

const leftBtn =
document.getElementById("left-btn");

const rightBtn =
document.getElementById("right-btn");

rightBtn.addEventListener("click",function(){

    scrollContainer.scrollBy({

        left:300,
        behavior:"smooth"

    });

});

leftBtn.addEventListener("click",function(){

    scrollContainer.scrollBy({

        left:-300,
        behavior:"smooth"

    });

});

// theme chane
// const themeBtn = document.getElementById("theme-btn");

// themeBtn.addEventListener("click", () => {

//     document.body.classList.toggle("light-theme");

//     if(document.body.classList.contains("light-theme")){
//         themeBtn.textContent = "🌙";
//     }else{
//         themeBtn.textContent = "☀️";
//     }

// });


// for faq section
const questions = document.querySelectorAll(".what");

questions.forEach(function(question){

    question.addEventListener("click", function(){

        const answer = question.nextElementSibling;

        if(answer.style.display==="block")
        {
            answer.style.display="none";
        }
        else
        {
            answer.style.display="block";
        }

    });

});