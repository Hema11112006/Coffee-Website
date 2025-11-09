const navlinks =  document.querySelector  All(".nav-menu .nav-link");
const menuOpenButton =  document.querySelector("#menu-open-button");
const menuCloseButton =  document.querySelector("#menu-Close-button");

menu-open-Button.addEvenListener("click", () => {
    document.body.classList.toggle ("show-mobile-menu");
 });

 menuCloseButton.addeventListener("click",() => menuOpenButton.click());    

 navlinks.forEach(link => {
   link.addEventListener("click", () => menuOpenButton.click());
 });
const swiper = new Swiper('.slide-wraper', {
  loop: true,
  grabcursor: true,
  spaceBetween: 25,

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  breakpoints: {
   0: {
   slidesPerView: 1
   },
      768: {
   slidesPerView: 1
      },
        1024: {
   slidesPerView: 1
      }
   }


});
 