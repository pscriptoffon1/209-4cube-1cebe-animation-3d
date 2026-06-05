$('.box1').css('transform', 'translate(-470px, -325px)');
$('.box3').css('transform', 'translate(-530px, -296px)');
$('.box4').css('transform', 'translate(-459.5px, -270px)');
$('.box5').css('transform', 'translate(-470px, -405px)');
$('.box6').css('transform', 'translate(-400px, -380px)');
$('.box7').css('transform', 'translate(-531px, -380px)');
$('.box8').css('transform', 'translate(-470px, -350px)');
function dropCubes() {
    $('.all')
        
}
setTimeout(function () {
    dropCubes();
}, 5000);
setTimeout(function () {
    $('.portal').addClass('active');
}, 4500);
function fly1(){
    $('.all').animate({
        top: '640px',
        
        transition: '2s'
    });
}
setTimeout(fly1, 5000);

function fly2() {     
        $('.a1').fadeOut(1000);
    };

setTimeout(fly2, 6000);

function fly3() {     
        $('.a2').fadeOut(1000);
    };

setTimeout(fly3, 6500);

function fly11(){
    $('.portal').animate({
        top: '500px',
        
        transition: '2s'
    });
}
setTimeout(fly11, 5500)