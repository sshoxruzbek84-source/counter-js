let count = document.querySelector('.count');
let dec = document.querySelector('.kamaytirish');
let reset = document.querySelector('.reset');
let inc = document.querySelector('.oshirish');
let number = 0

dec.addEventListener('click', () => {
    number--
   change()
});
inc.addEventListener('click', () => {
    number++
   change();
});
reset.addEventListener('click', () => {
    number = 0; 
   change()
});
function change() {
    count.textContent = number;
}
