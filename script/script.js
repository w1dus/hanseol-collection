

document.addEventListener("DOMContentLoaded", function(e){

  //슬라이드 메뉴 
  slide_menu();
  //qna토글
  qna_toggle();
})

const qna_toggle = () => {
  $('.main .qna-section .qna-list .item .qna-box.q-box').click(function(){
    $(this).siblings('.main .qna-section .qna-list .item .qna-box.a-box').slideToggle();
    $(this).toggleClass('show')
  })
}


const slide_menu = () => {
  $('header .menu-btn').click(function(){
    $(".slide-close-bg").addClass('show')
    $(".slide-menu").addClass('show')
  })
  
  $('.slide-close-bg').click(function(){
    $(".slide-close-bg").removeClass('show')
    $(".slide-menu").removeClass('show')
  })

  $('.slide-menu .btn-wrap .close-btn').click(function(){
    $(".slide-close-bg").removeClass('show')
    $(".slide-menu").removeClass('show')
  })
}