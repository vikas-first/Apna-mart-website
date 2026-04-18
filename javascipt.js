let icon=document.querySelector(".icon");
let ul=document.querySelector("ul");

icon.addEventListener("click",()=>{
    ul.classList.toggle("showData");
    if(ul.classList=="showData"){
        document.getElementById("bar").className="fa-solid fa-xmark";
    }else{
         document.getElementById("bar").className="fa-solid fa-bars";
    }
})

//nav bar------------------------------
let shops=document.getElementById("shops");          //hum is chiz se uss item ko call krte hai let document la use krke
let reviews=document.getElementById("reviews");
let blogs=document.getElementById("blogs");
let contacts=document.getElementById("contacts");


//jab hum link pe click krenge to uska color badal jayega uske liye function
// shops.addEventListener("click",()=>{
//     shops.style.color="black";
//     reviews.style.color="black";    //ye hum aese isliye krr rhe hai jab link open oga tab sirf shop ka color aqua hojaye or baki sabka white rhe
//     blogs.style.color="black";
//     contacts.style.color="black";

// })

// reviews.addEventListener("click",()=>{
//     reviews.style.color="black";
//     shops.style.color="black";
//     blogs.style.color="black";
//     contacts.style.color="black";


// })


// blogs.addEventListener("click",()=>{
//     blogs.style.color="black";
//     shops.style.color="black";
//     reviews.style.color="black";
//     contacts.style.color="black";


// })


// contacts.addEventListener("click",()=>{
//     contacts.style.color="black";
//     shops.style.color="black";
//     blogs.style.color="black";
//     reviews.style.color="black";


// })



//card jss for when we will tape so open that image's detail



let crd = document.querySelectorAll(".crd");
let itemPage = document.querySelector(".itemPage")
let container = document.querySelector(".container");
let itemImg = document.getElementById("itemImg");
let buyBtn = document.getElementById("buyBtn");

console.log(crd);


    crd.forEach(function(curValue){
         curValue.addEventListener("click", function(){
            itemPage.style.display="flex";
            container.style.display="none";

            let imgSrc = curValue.firstElementChild.src ;
            itemImg.src=imgSrc;
             
            let buyText =  document.querySelector(".buyText");
            buyBtn.addEventListener("click", function(){
                document.querySelector(".buyPage").style.display="block";
                buyText.innerHTML=`
                <h3>Enter Details :</h3>
                <input type="text" placeholder="Enter Your Name" id="name"> <br>
                <input type="text" placeholder="Enter Your Address" id="address"> <br>
                <input type="text" placeholder="Enter Your Mobile Number" id="num"> <br>
                <h3>Payment Option :</h3>
                <select>
                    <option value="Google-Pay">Google-Pay</option>
                    <option value="Phone-Pay">Phone-Pay</option>
                    <option value="Bharat-Pay">Bharat-Pay</option>
                    <option value="Cash-on-Delivery">Cash-on-Delivery</option>
    
                </select> <br>
                
    
                `
               let button =  document.createElement("button");
               button.innerText="Submit";
               buyText.appendChild(button);

               button.addEventListener("click", function(){
               let name = document.getElementById("name");

               if(name.value == "" && address.value == "" && num.value == ""){
                alert("Please Enter Detail")
               }else{
                alert("Your Response Recorded");
                document.querySelector(".buyPage").style.display="none";

               }
               })
                 
                let cross = document.querySelector(".cross");
                cross.addEventListener("click", function(){
                document.querySelector(".buyPage").style.display="none";

                }
                )
            })

             
         })

    })
 

    //connect--------------------------------------------------
     function connect(){
        let names = document.getElementById("names");
        let num = document.getElementById("number");
        if(name.value == "" && num.value == ""){
            alert("Fill Details")
        }else{
            alert("Thanks For Connecting")
        }

    }

     let slideIndex = 0;
        const slides = document.querySelectorAll('.slide');
        const dotsContainer = document.querySelector('.dots');

        // Create dots
        slides.forEach((_, i) => {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                slideIndex = i;
                showSlide();
            });
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.dot');

        function showSlide() {
            slides.forEach((slide, i) => {
                slide.classList.remove('active');
                dots[i].classList.remove('active');
                if (i === slideIndex) {
                    slide.classList.add('active');
                    dots[i].classList.add('active');
                }
            });
        }

        function nextSlide() {
            slideIndex = (slideIndex + 1) % slides.length;
            showSlide();
        }

        function prevSlide() {
            slideIndex = (slideIndex - 1 + slides.length) % slides.length;
            showSlide();
        }

        // Button Events
        document.querySelector('.next').addEventListener('click', nextSlide);
        document.querySelector('.prev').addEventListener('click', prevSlide);

        // Auto Slide
        setInterval(() => {
            nextSlide();
        }, 5000);

        // Initial Show
        showSlide()



       document.addEventListener("DOMContentLoaded", function() {
    if (window.location.pathname === "/" || 
        window.location.pathname === "/index.html" || 
        window.location.pathname.endsWith("index.html")) {
        
        const itemPage = document.querySelector(".itemPage");
        if (itemPage) {
            itemPage.style.display = "none";
        }
    }
});

// email validation
const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");

emailInput.addEventListener("input", function() {
    const emailValue = this.value.trim();
    
    // Email format check
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
    if (emailValue === "") {
        emailError.textContent = "";                    // Empty hai to error mat dikhao
    } 
    else if (!emailPattern.test(emailValue)) {
        emailError.textContent = "Please enter a valid email (example@gmail.com)";
    } 
    else {
        emailError.textContent = "";                    // Sahi email hai
    }
});