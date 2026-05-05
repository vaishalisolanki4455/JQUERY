$(document).ready(function () {
    // $("p").click(function () {
    //     $(this).hide();
    // });
    // $("#a").dblclick(function () {
    //     $(this).hide();
    // });
    // $("#b").mouseenter(function () {
    //     $(this).hide();
    // });
    // $("#b").hover(function (){
    //     $(this).hide();
    //     console.log("thank for coming")
    // });
    // $("#b").on(
    //     {
    //         click: function(){
    //             console.log("xcvghj");
    //             $(this).hide();
    //         }
    //     }
    // )

    $("#x").click(function (){
        // $("p").toggle(1000);
        // $("p").fadeOut(1000);
        // $("p").fadeToggle(1000);
        // $("p").slideUp(1000);
        // $("p").slideDown(1000);
        // $("p").slideToggle(1000);
        $("p").animate({
            opacity: 0.5,
            height: '50px',
            width: '500px'
        },2000)

    })
});
