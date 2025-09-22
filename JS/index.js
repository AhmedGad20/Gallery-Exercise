imagesList = document.querySelectorAll("#gallery img");

(function (){
    let counter = 0;
        imagesList.forEach(function(imageEle){
        let newIndicator = document.createElement("li");
        newIndicator.className =
         (counter == imagesList.length-1)? 
        "fs-6 rounded-circle":(counter == 0)? "active fs-6 rounded-circle me-2":"fs-6 rounded-circle me-2";

        newIndicator.textContent = counter+1;
        document.querySelector(".indicators ul").append(newIndicator);
        counter++;
        })
    })();
let popUpEle = document.querySelector(".popup"),
    popupKeys = document.querySelectorAll("#gallery .item i"),
    popupClose = popUpEle.querySelector(".close"),
    popupImg = popUpEle.querySelector("Img") ,
    currentImgIndex,
    popupIndicators = popUpEle.querySelectorAll(".indicators li"),
    popupNext = popUpEle.querySelector(".next"),
    popupPrev = popUpEle.querySelector(".prev");
    
 

function togglePopup(){
     popUpEle.classList.toggle("show");
}
 
function updateIndicator(){
    document.querySelector(".indicators ul li.active").classList.remove("active");
popupIndicators[currentImgIndex].classList.add("active");
}

function updatePopupImg(newSrc){
    popupImg.setAttribute("src",newSrc);
}

function showNextImg (){
    
        currentImgIndex = (currentImgIndex >= imagesList.length-1)? 0 : ++currentImgIndex;
        
        let nextImgIndex = currentImgIndex,
        nextImgSrc = imagesList[nextImgIndex].getAttribute("src");
        updatePopupImg(nextImgSrc);
        updateIndicator();

        
      
}

function showPrevImg (){
    
        currentImgIndex = (currentImgIndex <= 0)? imagesList.length - 1 : --currentImgIndex;
        
        let prevImgIndex = currentImgIndex,
        prevImgSrc = imagesList[prevImgIndex].getAttribute("src");
        updatePopupImg(prevImgSrc);
        updateIndicator();

        
      
}


    popupKeys.forEach(function (popupKey) {
    popupKey.addEventListener("click",function(){
        let currentImgEle = popupKey.parentElement.previousElementSibling,
            currentImgSrc = currentImgEle.getAttribute("src");
            currentImgIndex = currentImgEle.dataset.index; 
            updateIndicator();

            updatePopupImg(currentImgSrc)
    
            togglePopup();
    });
    });

    popupClose.addEventListener("click", togglePopup );
   
     popUpEle.addEventListener("click", togglePopup);

      popUpEle.querySelector(".box").addEventListener("click", function(e){
e.stopPropagation();
      });
      popupNext.addEventListener("click",showNextImg);
      popupPrev.addEventListener("click",showPrevImg)

popupIndicators.forEach((popupIndicator) =>{
popupIndicator.addEventListener("click",() =>{
let popupIndicatorsArr = Array.from(popupIndicators);

currentImgIndex = popupIndicatorsArr.indexOf(popupIndicator);

let currentImgSrc = imagesList[currentImgIndex].getAttribute("src");
updatePopupImg(currentImgSrc);
updateIndicator();
    })
});

document.addEventListener("keydown", function (e) {
    
    if (!popUpEle.classList.contains("show")) return; 

    if (e.key === "ArrowRight") {
        showNextImg();
    } else if (e.key === "ArrowLeft") {
        showPrevImg();
    }

    if (!isNaN(e.key) && e.key !== "0") {
        let num = parseInt(e.key) - 1; 
        if (num >= 0 && num < imagesList.length) {
            currentImgIndex = num;
            let currentImgSrc = imagesList[currentImgIndex].getAttribute("src");
            updatePopupImg(currentImgSrc);
            updateIndicator();
        }
    }

    if (e.key === "Escape") {
        togglePopup();
    }
});