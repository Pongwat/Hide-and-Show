$(document).ready(function(){
    $(".content").hide();
    $("button").click(function(){

    $(".content").toggle();
  });
});

const arrowContainer = document.getElementById('arrowContainer');
const arrowIcon = document.getElementById('arrowIcon');

arrowContainer.addEventListener('click', function() {
  // Toggle the 'rotate' class on the icon
  arrowIcon.classList.toggle('rotate');
});