```javascript
// MENU KHI CUỘN

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

header.classList.add("active");

}else{

header.classList.remove("active");

}

});


// CUỘN MƯỢT

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior:"smooth"

});

});

});


// HIỆU ỨNG HIỆN KHI CUỘN

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll("section").forEach(sec=>{

observer.observe(sec);

});


// POPUP SẢN PHẨM

const buttons=document.querySelectorAll(".card button");

buttons.forEach(btn=>{

btn.addEventListener("click",()=>{

alert("Sản phẩm sẽ được mở trang chi tiết.");

});

});


// NÚT LÊN ĐẦU TRANG

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.className="topBtn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

topBtn.style.display=window.scrollY>400?"block":"none";

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};
```
