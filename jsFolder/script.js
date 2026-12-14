const slides = document.querySelectorAll(".slider-box .slide");
const prevBtn=document.getElementById("prevSlide");
const nextBtn= document.getElementById("nextSlide");
let indeksi=0;
    function shfaqSlajdin(nr){
        if(slides.length === 0){
            return;

        }
        indeksi =(nr + slides.length) % slides.length;
        slides.forEach(function(slide,i) {
            slide.classList.toggle("active",i === indeksi);

        });


    }

    if(slides.length>0){
shfaqSlajdin(0);

    }
if(prevBtn){
    prevBtn.addEventListener("click",function() {
        shfaqSlajdin(indeksi-1);


    });


}


if(nextBtn){
    nextBtn.addEventListener("click",function() {
        shfaqSlajdin(indeksi+1);

    });


}

const searchForm = document.querySelector(".search-bar");
if(searchForm){
    searchForm.addEventListener("submit",function(e){
        e.preventDefault();
        const inputKerko = searchForm.querySelector("input");
        const teksti = inputKerko ? inputKerko.value.trim():"";
        if(teksti === ""){
            return;

        }
        window.location.href="cars.html";
    });


}

const filterForm=document.querySelector(".filter-bar");
const categoryFilter=document.getElementById("categoryFilter");
const transmissionFilter=document.getElementById("transmissionFilter");
const vehicleCards=document.querySelectorAll(".fleet-grid .vehicle-card");
function filtroMakinat(){
    if(vehicleCards.length === 0){
        return;

    }

    const kategoria = categoryFilter ? categoryFilter.value.toLowerCase() : "all";
    const marshi=transmissionFilter
    ? transmissionFilter.value.toLowerCase()
    : "all";

    for(const card of vehicleCards){
        const cardKategoria =(card.dataset.category || "").toLowerCase();
        const cardMarshi = (card.dataset.transmission || "").toLowerCase();

        const perputhetKategoria =
        kategoria === "all" ||
        cardKategoria === kategoria ||
        (kategoria === "elektrik" && cardKategoria === "electric");

        const perputhetMarshi = marshi ==="all" || cardMarshi === marshi;
        if(perputhetKategoria && perputhetMarshi){
            card.style.display="";
}else{
    card.style.display = "none";

}



    }



}

if(filterForm && vehicleCards.length > 0){
    filterForm.addEventListener("submit", function(e){
        e.preventDefault();
        filtroMakinat();

    });
if(categoryFilter){
    categoryFilter.addEventListener("change",filtroMakinat);
}

    if(transmissionFilter){
        transmissionFilter.addEventListener("change",filtroMakinat);
    }

}

const toggleButtons = document.querySelectorAll(".toggle-password");
for(const btn of toggleButtons){
    btn.addEventListener("click", function() {
        const targetId=btn.dataset.target;
        const fusha=targetId ? document.getElementById(targetId) :null;
        if(!fusha){
            return;
        }
        if(fusha.type === "password"){
            fusha.type="text";
            btn.textContent="Fsheh";
        }else{
            fusha.type="password";
            btn.textContent = "Shfaq";
        }

    });

}



const loginForm= document.getElementById("loginForm");
const loginMessage=document.getElementById("loginMessage");
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(loginForm){
    loginForm.addEventListener('submit',function (e){
        e.preventDefault();

        const emailInput=document.getElementById("loginEmail");
        const passwordInput=document.getElementById("loginPassword");
        const email = emailInput ? emailInput.value.trim():"";
        const password = passwordInput ? passwordInput.value :"";

        if(loginMessage){
            loginMessage.textContent="";

        }
        if(!emailRegex.test(email) || password.length <6){
            if(loginMessage){
                loginMessage.textContent=
                "Shkruaj një email të vlefshëm dhe fjalkalim me të pakten 6 karaktere.";

            }
            return;
        }
        if(loginMessage){
            loginMessage.textContent="U kyçët me sukses.";
        }
        loginForm.reset();
    });

}

const registerForm = document.getElementById("registerForm");
const registerMessage=document.getElementById("registerMessage");
const emriRegex= /^[A-Za-zËëç\s]{3,}$/;
const telefoniRegex=/^(\+383|0)4[3-9]\d{6}$/;

    if(registerForm){
        registerForm.addEventListener("submit", function(e){
            e.preventDefault();

            const fullNameInput=document.getElementById("fullName");
            const emailInput=document.getElementById("registerEmail");
            const phoneInput=document.getElementById("phone");
            const passwordInput=document.getElementById("registerPassword");
            const confirmInput=document.getElementById("confirmPassword");

            const fullName=fullNameInput ? fullNameInput.value.trim():"";
            const email = emailInput ? emailInput.value.trim():"";
            const phone= phoneInput ? phoneInput.value.trim():"";
            const password= passwordInput ? passwordInput.value:"";
            const confirmPassword=confirmInput ? confirmInput.value:"";

            if(registerMessage){
                registerMessage.textContent="";

            }
            let kaGabime=false;
            if(!emriRegex.test(fullName)){
                kaGabime=true;
                if(registerMessage){
                    registerMessage.textContent=
                    "Emri duhet të ketë të paktën 3 shkronja.";
                }
            }else if(!emailRegex.test(email)){
                kaGabime=true;
                if(registerMessage){
                    registerMessage.textContent="Email-i nuk është i vlefshëm.";
                }
            }else if(!telefoniRegex.test(phone)){
                kaGabime=true;
                if(registerMessage){
                    registerMessage.textContent=
                    "Formati i telefonit: 044123456 ose +38344123456.";
                }
            }else if(password !== confirmPassword){
                kaGabime=true;
                if(registerMessage){
                    registerMessage.textContent="Fjalëkalimet nuk perputhen.";
                }
            }

            if(!kaGabime){
                const perdoruesi={
                    emri:fullName,
                    email:email,
                    telefoni:phone
                };
                localStorage.setItem("perdoruesiCarKosova",JSON.stringify(perdoruesi));
                if(registerMessage){
                    registerMessage.textContent = "Regjistrimi u krye me sukses.";
                }
                registerForm.reset();
            }
















        });

    }



















