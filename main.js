
const images = Array.from(document.querySelectorAll('#slider-images img'));
const total = images.length;
const counter = document.getElementById('slider-counter');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
const dotsContainer = document.getElementById('dots');
let current = 0;
const createDots =()=>{
images.forEach((_,index)=>{
const li =document.createElement("li");
li.textContent = index + 1;
li.dataset.index = index;
dotsContainer.append(li);
})
};
const updateUI = ()=>{
images.forEach(i=>i.classList.remove("active"));
dotsContainer.querySelectorAll('li').forEach(li=>li.classList.remove("active"));
images[current].classList.add("active");
dotsContainer.children[current].classList.add('active');
counter.textContent = `Slide ${current + 1} of ${total}`;
nextBtn.disabled = current === total-1;
prevBtn.disabled = current === 0;
};
const init = ()=>{
createDots();
updateUI();


}


init();