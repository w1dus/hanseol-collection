

document.addEventListener("DOMContentLoaded", function(e){

  //슬라이드 메뉴 
  slide_menu();
  //qna토글
  qna_toggle();
  //팝업 스크롤 디자인 커스텀
  scroll_custom();
  //버튼 클릭시 팝업 show hide
  popup_show_hide();
  //스크롤 이동
  scroll_move();

})

const scroll_move = () => {
  $(".scroll-move").click(function(e){  
    var header_height = $('header').outerHeight(true);
    e.preventDefault();       
    $('html,body').animate({scrollTop:$(this.hash).offset().top - header_height}, 1000);
  });
}

const popup_show_hide = () => {

  //팝업열기
  $('[class*="-btn"]').on('click', function (e) {
    e.preventDefault();
    const btnClass = this.className.split(' ').find(c => c.includes('-btn'));
    const popupClass = btnClass.replace('-btn', '');
  
    $('.popup').removeClass('show');
    $('.' + popupClass).addClass('show');
  });



  //팝업 닫기 
  $('.close-btn').click(function(){
    $('.service-popup-section').removeClass('show');
    $('.lawyer-popup-section').removeClass('show');
  })

}

const scroll_custom = () => {
  const scroll_custom = () => {
    const Scrollbar = window.Scrollbar;
    const targets = document.querySelectorAll('.my-scrollbar');
  
    targets.forEach(el => {
      Scrollbar.init(el, {
        damping: 0.08
      });
    });
  };
  
  scroll_custom();
  
}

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