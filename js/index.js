var myItem = document.querySelectorAll('.item')
var boxModal = document.querySelector('.box-modal')
var box = document.querySelector('.box')
var closeBtn = document.querySelector('#closeBtn')
var index;

for (let i = 0; i < myItem.length; i++) {
    myItem[i].addEventListener('click', function (e) {
        index = i;
        boxModal.classList.replace('d-none', 'd-flex')
        var itemImage = myItem[i].querySelector('img').getAttribute('src')
        console.log(itemImage);
        box.style.setProperty('background-image', `url(${itemImage})`)
    })
}

function slide(value) {
    index = index + value

    if (index < 0) {
        index = myItem.length - 1;

    } else if (index >= myItem.length) {
        index = 0
    }
    var itemImage = myItem[index].querySelector('img').getAttribute('src')
    box.style.setProperty('background-image', `url(${itemImage})`)
}

function closemodal() {
    boxModal.classList.replace('d-flex', 'd-none')

}

boxModal.addEventListener('click', function (e) {
    if (e.target == e.currentTarget || e.target == closeBtn) {
        closemodal()
    }
})

closeBtn.nextElementSibling.addEventListener('click', function () {
    slide(1)
})

closeBtn.previousElementSibling.addEventListener('click', function () {
    slide(-1)
})

document.addEventListener('keydown', function (e) {
    if (e.key == 'ArrowRight') {
        slide(1)
    } else if (e.key == 'ArrowLeft') {
        slide(-1)
    } else if (e.key == 'Escape') {
        closemodal()
    }
})