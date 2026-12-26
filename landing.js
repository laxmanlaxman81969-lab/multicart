let heroImage = document.getElementById("heroImage");

let heroTitle = document.getElementById("heroTitle");

let heroDescription = document.getElementById("heroDescription");

let prevBtn = document.getElementById("prevBtn");

let nextBtn = document.getElementById("nextBtn");

let dots = document.querySelectorAll(".dot");



let banners = [
    {
        image: "bannerimages/landingimgtest2.jpeg",
        title: "Shop Smart. Live Better.",
        description: "Discover amazing deals on electronics, fashion, home and more."
    },
    {
        image: "bannerimages/banner1.jpeg",
        title: "Upgrade Your Lifestyle.",
        description: "Explore amazing products that make everyday life better."
    },
    {
        image: "bannerimages/banner2.jpeg",
        title: "Style That Speaks.",
        description: "Discover the latest trends and refresh your wardrobe."
    },
    {
        image: "bannerimages/banner3.jpeg",
        title: "Make Your Home Beautiful.",
        description: "Find everything you need to create your dream home."
    },
    {
        image: "bannerimages/banner4.jpeg",
        title: "Discover More. Save More.",
        description: "Enjoy exciting deals on your favourite products."
    },
    {
        image: "bannerimages/banner5.jpeg",
        title: "Everything You Love, One Place.",
        description: "Shop your favourites with convenience and great value."
    }
];

let currentIndex = 0;

function showBanner(){
let currentBanner = banners[currentIndex];
 heroImage.src = currentBanner.image;
    heroTitle.textContent = currentBanner.title;
    heroDescription.textContent = currentBanner.description;
    dots.forEach(function(dot, index) {
    dot.classList.toggle("active", index === currentIndex);
});
}
showBanner();

nextBtn.addEventListener("click",function() {
    currentIndex++;

    if(currentIndex >= banners.length){
        currentIndex = 0;
    }
    showBanner();
});
prevBtn.addEventListener("click",function() {
    currentIndex--;

    if(currentIndex < 0){
        currentIndex = banners.length -1;
    }
    showBanner();
});
dots.forEach(function(dot, index) {
    dot.addEventListener("click", function() {
        currentIndex = index;
        showBanner();
    });
});

let sliderInterval = setInterval(function() {
    currentIndex++;

    if (currentIndex >= banners.length) {
        currentIndex = 0;
    }

    showBanner();

}, 2000);

let heroSlider = document.querySelector(".hero-slider");

heroSlider.addEventListener("mouseenter", function() {
    clearInterval(sliderInterval);
});

heroSlider.addEventListener("mouseleave", function() {
    sliderInterval = setInterval(function() {
        currentIndex++;

        if (currentIndex >= banners.length) {
            currentIndex = 0;
        }

        showBanner();

    }, 2000);
});