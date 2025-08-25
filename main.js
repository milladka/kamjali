$(window).scroll(function() {
    if ($(this).scrollTop()>0)
    {
        $('.logo-home-left').fadeOut();
    }
    else
    {
        $('.logo-home-left').fadeIn();
    }
});
$(window).scroll(function() {
    if ($(this).scrollTop()>0)
    {
        $('.logo-home-right').fadeIn();
        $('.title-logo-top').fadeIn();
    }
    else
    {
        $('.logo-home-right').fadeOut();
        $('.title-logo-top').fadeOut();
    }
});
var $menu = $(".menu");
var $pages = $(".page");
var $menuLi = $menu.find("li").not(".to-home");
var $pages2 = $(".page2");
var $pagename= $(".pro-name");
//interna vars
var currentPage = "";
// $toHome.on("click", function() {
//     currentPage = "";
//     TweenMax.to($pages, 0.5, {
//         left: "100%"
//     });
// });
$menuLi.on("click", function(event) {
    var $this = $(this);
    var thisHref = $this.find("a").attr("href");

    if (currentPage !== thisHref && $pages.filter(thisHref).length > 0) {
        currentPage = thisHref;
        TweenMax.to($pages, 0.8, {
            left: "100%"
        },1.5);
        TweenMax.to($pages2, 0.8, {
            left: "-100%"
        },1.5);

        TweenMax.to($pages.filter(thisHref), 0.8, {
            left: "0%"
        });
        TweenMax.to($pages2.filter(thisHref), 0.8, {
            left: "0%"
        });
        TweenLite.to($menuLi.filter(".active"), 0.5, {
            className: "-=active"
        });
        TweenLite.to($this, 0.5, {
            className: "+=active"
        });
        TweenMax.to($pagename, 0.8, {
            opacity: "0"
        },1.5);
        TweenMax.to($pagename.filter(thisHref), 0.8, {
            opacity: "1"
        });
    }
    event.preventDefault();
});
var $menu2 = $(".menu2");
var $pages222 = $(".page222");
var $menuLi2 = $menu2.find("li").not(".to-home");
var $pages22 = $(".page22");
//interna vars
var currentPage = "";
// $toHome.on("click", function() {
//     currentPage = "";
//     TweenMax.to($pages, 0.5, {
//         left: "100%"
//     });
// });
$menuLi2.on("click", function(event) {
    var $this = $(this);
    var thisHref = $this.find("a").attr("href");

    if (currentPage !== thisHref && $pages222.filter(thisHref).length > 0) {
        currentPage = thisHref;
        TweenMax.to($pages222, 0.8, {
            left: "100%"
        },1.5);
        TweenMax.to($pages22, 0.8, {
            left: "-100%"
        },1.5);

        TweenMax.to($pages222.filter(thisHref), 0.8, {
            left: "0%"
        });
        TweenMax.to($pages22.filter(thisHref), 0.8, {
            left: "0%"
        });
        TweenLite.to($menuLi2.filter(".active"), 0.5, {
            className: "-=active"
        });
        TweenLite.to($this, 0.5, {
            className: "+=active"
        });
    }
    event.preventDefault();
});
var buttons = $(".but");
var boxes = $(".test");
buttons.click(function() {
    var i = $(this).index(".but");
    TweenMax.to(".test", 1, {autoAlpha:0});
    TweenMax.to(boxes[i], 1, {autoAlpha:1});
});
var $menuart = $(".menuart");
var $pagesart = $(".pageart");
var $menuLiart = $menuart.find("li");
var $pages2art = $(".page2art");
var $but = $menuLiart.find("a");
//interna vars
var currentPage = "";
$menuLiart.on("click", function(event) {
    var $this = $(this);
    var thisHref = $this.find("a").attr("href");
    if (currentPage !== thisHref && $pagesart.filter(thisHref).length > 0) {
        currentPage = thisHref;
        TweenMax.to($pagesart, 1, {
            left: "100%"
        },1.5);
        TweenMax.to($pages2art, 1, {
            left: "-100%"
        },1.5);
        TweenMax.to($pagesart.filter(thisHref), 1, {
            left: "0%"
        });
        TweenMax.to($pages2art.filter(thisHref), 1, {
            left: "0%"
        });
        // TweenMax.to($pagename, 0.8, {
        //     opacity: "0"
        // },0.3);
        // TweenMax.to($pagename.filter(thisHref), 0.3, {
        //     opacity: "1"
        // });
    }
    event.preventDefault();
});
var $pronames = $(".bg-select-name");
var $arrows = $ (".bg-select-arrow");
var buttonsart = $(".but2");
var boxes2 = $(".bg-select");
var overlay =$(".overlay");
buttonsart.click(function() {
    var i = $(this).index(".but2");
    TweenMax.to(".bg-select", 1, {height:0});
    TweenMax.to(boxes2[i], 1, {height:"100%", autoAlpha:1});
    // TweenMax.to(".bg-select-arrow", 1, {autoAlpha:0});
    // TweenMax.to($arrows[i],0.5,{y:10, autoAlpha:1});
    TweenMax.to(".bg-select-name", 1, {autoAlpha:0});
    TweenMax.to($pronames[i],0.5,{y:-10, autoAlpha:1});
    TweenLite.to(overlay, 0.5, {
        className: "-=actived"
    });
    TweenLite.to(overlay[i], 0.5, {
        className: "+=actived"
    });
});
// Init ScrollMagic
var controller = new ScrollMagic.Controller();
// build a scene
var ourScene = new ScrollMagic.Scene({
    triggerElement: '#l_character',
    duration: '100%',
    reverse: true
})
    .setClassToggle('.title-charcter', 'fade-in') // add class to project01
    .addTo(controller);
var ourScene2 = new ScrollMagic.Scene({
    triggerElement: '#l_art',
    duration: '100%',
    reverse: true
})
    .setClassToggle('.title-art', 'fade-in') // add class to project01
    .addTo(controller);
var ourScene3 = new ScrollMagic.Scene({
    triggerElement: '#l_project',
    duration: '100%',
    reverse: true
})
    .setClassToggle('.title-architecture', 'fade-in') // add class to project01
    .addTo(controller);
var ourScene4 = new ScrollMagic.Scene({
    triggerElement: '#l_picture1',
    duration: '100%',
    reverse: true
})
    .setClassToggle('.title-Biography', 'fade-in') // add class to project01
    .addTo(controller);
var ourScene5 = new ScrollMagic.Scene({
    triggerElement: '#l_banner',
    duration: '100%',
    reverse: true
})
    .setClassToggle('.title-contact', 'fade-in') // add class to project01
    .addTo(controller);
var ourScene6 = new ScrollMagic.Scene({
    triggerElement: '#l_campaign',
    duration: '100%',
    reverse: true
})
    .setClassToggle('.title-charcter', 'fade-in') // add class to project01
    .addTo(controller);
var ourScene7 = new ScrollMagic.Scene({
    triggerElement: '#l_publication',
    duration: '100%',
    reverse: true
})
    .setClassToggle('.title-publication', 'fade-in') // add class to project01
    .addTo(controller);
var ourScene8 = new ScrollMagic.Scene({
    triggerElement: '#l_picture2',
    duration: '100%',
    reverse: true
})
    .setClassToggle('.title-charcter', 'fade-in') // add class to project01
    .addTo(controller);
var ourScene9 = new ScrollMagic.Scene({
    triggerElement: '#l_brand',
    duration: '100%',
    reverse: true
})
    .setClassToggle('.title-blog', 'fade-in') // add class to project01
    .addTo(controller);
function play() {
    setInterval(function(){
        var next2 = $(".bd .active" ).removeClass("active").next("img");
        if (!next2.length) {
            next2 = $(".bd img:first");
        }
        next2.addClass("active");
    }, 5000);
}play();
function play3() {
    setInterval(function(){
        var next2 = $(".bc .active" ).removeClass("active").next("img");
        if (!next2.length) {
            next2 = $(".bc img:first");
        }
        next2.addClass("active");
    }, 5000);
}play3();
function play4() {
    setInterval(function(){
        var next2 = $(".af .active" ).removeClass("active").next("img");
        if (!next2.length) {
            next2 = $(".af img:first");
        }
        next2.addClass("active");
    }, 5000);
}play4();
function play5() {
    setInterval(function(){
        var next2 = $(".ag .active" ).removeClass("active").next("img");
        if (!next2.length) {
            next2 = $(".ag img:first");
        }
        next2.addClass("active");
    }, 5000);
}play5();
function play6() {
    setInterval(function(){
        var next2 = $(".am .active" ).removeClass("active").next("img");
        if (!next2.length) {
            next2 = $(".am img:first");
        }
        next2.addClass("active");
    }, 5000);
}play6();
// ======================================================picture project function===========================================
var varpic1 = $ ("#pic1btn");
// varpic1.click(function() {
    function playgallary() {
        setInterval(function mmac2() {
            var nextpicgallary1 = $(".pic1left2 .active1,.pic1right2 .active1").removeClass("active1").next("img");
            if (!nextpicgallary1.length) {
                nextpicgallary1 = $(".pic1left2 img:first,.pic1right2 img:first");
            }

            nextpicgallary1.addClass("active1");
        }, 5000);
    }
    playgallary();
//     setTimeout(mmac2,2000);
// });
var varpic2 = $ ("#pic2btn");
// varpic2.click(function() {
    function playgallary2() {
        setInterval(function mmac2() {
            var nextpicgallary2 = $(".pic1left1 .active1,.pic1right1 .active1").removeClass("active1").next("img");
            if (!nextpicgallary2.length) {
                nextpicgallary2 = $(".pic1left1 img:first,.pic1right1 img:first");
            }
            nextpicgallary2.addClass("active1");
        }, 5000);
    }
    playgallary2();
//     setTimeout(mmac2,2000);
// });
var varpic3 = $ ("#pic3btn");
// varpic3.click(function() {
function playgallary3() {
    setInterval(function mmac2() {
        var nextpicgallary2 = $(".pic1left3 .active1,.pic1right3 .active1").removeClass("active1").next("img");
        if (!nextpicgallary2.length) {
            nextpicgallary2 = $(".pic1left3 img:first,.pic1right3 img:first");
        }
        nextpicgallary2.addClass("active1");
    }, 5000);
}
playgallary3();
//     setTimeout(mmac2,2000);
// });
var varpic4 = $ ("#pic4btn");
// varpic3.click(function() {
function playgallary4() {
    setInterval(function mmac2() {
        var nextpicgallary2 = $(".pic1left4 .active1,.pic1right4 .active1").removeClass("active1").next("img");
        if (!nextpicgallary2.length) {
            nextpicgallary2 = $(".pic1left4 img:first,.pic1right4 img:first");
        }
        nextpicgallary2.addClass("active1");
    }, 5000);
}
playgallary4();
var varpic5 = $ ("#pic5btn");
// varpic3.click(function() {
function playgallary5() {
    setInterval(function mmac2() {
        var nextpicgallary2 = $(".pic1left5 .active1,.pic1right5 .active1").removeClass("active1").next("img");
        if (!nextpicgallary2.length) {
            nextpicgallary2 = $(".pic1left5 img:first,.pic1right5 img:first");
        }
        nextpicgallary2.addClass("active1");
    }, 5000);
}
playgallary5();
var varpic6 = $ ("#pic6btn");
// varpic3.click(function() {
function playgallary6() {
    setInterval(function mmac2() {
        var nextpicgallary2 = $(".pic1left6 .active1,.pic1right6 .active1").removeClass("active1").next("img");
        if (!nextpicgallary2.length) {
            nextpicgallary2 = $(".pic1left6 img:first,.pic1right6 img:first");
        }

        nextpicgallary2.addClass("active1");
    }, 5000);
}
playgallary6();
(function(){
    if (window.jQuery) {
        // jQuery version
        $(document).ready(function(){
            // Add a 'js' class to the html tag
            // If you're using modernizr or similar, you
            // won't need to do this
            $('html').addClass('js');
            // Fade in videos
            var $fade_in_videos = $('.video-bg video');
            $fade_in_videos.each(function(){
                if( $(this)[0].currentTime > 0 ) {
                    // It's already started playing
                    $(this).addClass('is-playing');
                } else {
                    // It hasn't started yet, wait for the playing event
                    $(this).on('playing', function(){
                        $(this).addClass('is-playing');
                    });
                }
            });
            // Scrap videos on iOS because it won't autoplay,
            // it adds it's own play icon and opens the
            // media player when clicked
            var iOS = /iPad|iPhone|iPod/.test(navigator.platform) || /iPad|iPhone|iPod/.test(navigator.userAgent);
            if( iOS ) {
                $('.video-bg video').remove();
            }
        });
    } else {
        // Vanilla JS version
        // Add a 'js' class to the html tag
        // If you're using modernizr or similar, you
        // won't need to do this
        document.documentElement.className += " js";
        // Fade in videos
        var fade_in_videos = document.querySelectorAll('.video-bg video');
        for( i=0; i<fade_in_videos.length; i++ ) {
            if( fade_in_videos[i].currentTime > 0 ) {
                // It's already started playing
                fade_in_videos[i].className += ' is-playing';
            } else {
                // It hasn't started yet, wait for the playing event
                fade_in_videos[i].addEventListener("playing", function(){
                    if(this.className.indexOf('is-playing') < 0) {
                        this.className += ' is-playing';
                    }
                });
            }
        }
        // Scrap videos on iOS because it won't autoplay,
        // it adds it's own play icon and opens the
        // media player when clicked
        var iOS = /iPad|iPhone|iPod/.test(navigator.platform);
        if( iOS ) {
            var background_videos = document.querySelectorAll('.video-bg video');
            for( i=0; i<background_videos.length; i++ ) {
                background_videos[i].parentNode.removeChild(background_videos[i]);
            }
        }

    }
})();
