const navs = document.querySelector('.navbar__menu__list');
const toggle=document.querySelector('#toggle');

toggle.addEventListener("click", () => {
    navs.classList.toggle('active'); 
    console.log("hello");
});
// @media screen and (min-width:384px) {
//     .cta-buttons > a ,.cta__btn >a {
//         padding:15px 30px;
//     }
// }




