// JavaScript Document
(function( $ ){
    var settings = {
        defaultScrollingColumn:"#rightContent",
        contentSet:null
    };
    var scrollTimer = 0;
    var animating = true;
    var shouldAnimate = true;

    var methods = {
        init:function(options){
            var pp = this;
            adjustColumnPos();
            return this.each(function(){
                var $this = $(this),
                    data = $this.data("scollerCooder")

                $.extend(settings, options);
                $(pp).scroll(onWindowScroll);

                // If the plugin hasn't been initialized yet
                if ( ! data ) {
                    $this.data("scollerCooder", {
                        target : $this
                    });
                }
                //$("#r_brand").bgSlider({speedY:+1});
            });
        }
    };

    adjustColumnPos = function()
    {
        $(settings.defaultScrollingColumn).css("bottom", 0);
    }

    onWindowScroll = function()
    {
        $(settings.defaultScrollingColumn).css("bottom", - $(this).scrollTop());
    }

    $.fn.scollerCooder = function(method) {
        // Method calling logic
        if ( methods[method] ) {
            return methods[ method ].apply( this, Array.prototype.slice.call( arguments, 1 ));
        } else if ( typeof method === 'object' || ! method ) {
            return methods.init.apply( this, arguments );
        } else {
            $.error( 'Method ' +  method + ' does not exist on jquery.scollerCooder' );
        }
    };
})( jQuery );


xylem = {
    TransitionManager : function(cs,e,sectionReachedCB,sectionChangedCB){
        var scrollTimer = 0;
        var scrollColumn = e;
        var contentSet = cs;
        var sectionReached = sectionReachedCB;
        var sectionChanged = sectionChangedCB;
        var oldTarget;
        var oldSectionTarget;
        var animatingToSection = false;

        var tm = this;

        this.initialize = function(){
            scrollColumn = e;
            e.scollerCooder();
            e.scroll(onWindowScroll);
        }

        this.scrollToSection = function(s){
            var target = $(s);
            animatingToSection = true;

            $('html,body').stop();
            $('html,body').animate({scrollTop: target.offset().top}, 600, onScrollAnimationFinished);
        }

        var onScrollAnimationFinished = function(){
            animatingToSection = false;
        }

        this.onScrollFinished = function()
        {
            //find the closest element
            var target = getNearestSection();

            sectionChanged.apply(target,[(oldSectionTarget == undefined || target.attr('id') != oldSectionTarget.attr('id'))]);

            oldSectionTarget = target;
        }

        var onWindowScroll = function()
        {
            var target = getNearestSection();
            if(oldTarget == undefined || target.attr('id') != oldTarget.attr('id'))
            {
                oldTarget = target;
                sectionReached.apply(target);
            }
            clearTimeout(scrollTimer);
            if(!animatingToSection) scrollTimer = setTimeout( tm.onScrollFinished, 1000 );
        }

        var getNearestSection = function(){
            var targetOffset = 1000000000;
            var closestTarget;
            contentSet.each(function(){

                if(Math.abs($(scrollColumn).scrollTop()-$(this).offset().top)<=targetOffset)
                {
                    closestTarget = $(this);
                    targetOffset = Math.abs(scrollColumn.scrollTop()-$(this).offset().top);
                }
            });
            return closestTarget;
        }
    }
}


function onAddressChange(e){
    var addressArr = e.value.split("/");
    var addressSecVal = addressArr[1];
    var addressSubSecVal = addressArr[2];

    pendingSection = addressSecVal;

    if(addressSecVal.length>0)tm.scrollToSection("#l_"+addressSecVal);
    if(addressSubSecVal && addressSubSecVal.length>0) pendingSubSection = addressSubSecVal;
}

function onSectionChange(){

    //alert($(this).attr("id"));
    //alert($('.must').last().attr("id"));
    if( $(this).attr("id") == 'r_banner')
    {
        $("#footer").animate({"bottom":0});
    }
    else if(parseInt($("#footer").css("bottom"),10)==0)
    {
        $("#footer").animate({"bottom":-$("#footer").outerHeight(true)});
    }
    //if( $(this).attr("id") == $('.must').first().attr("id"))
    //{
    //	$("#short-menu").animate({"top":-40});
    //}
    //else if(parseInt($("#short-menu").css("top"),10)==-40)
    //{
    //	$("#short-menu").animate({"top":0});
    //}
}

function onSectionChangeFinished(vDiffSection){
    var addressArr = $.address.value().split("/");
    var addressSecVal = addressArr[1];
    var addressSubSecVal = (pendingSubSection && pendingSubSection.length>0)? pendingSubSection:"";
    var $me = $(this);

    $.address.value($me.attr('id').substring(2)+"/"+addressSubSecVal);
    $.address.update();

    var resetFunction = $me.data('resetFunction');
    if(resetFunction && vDiffSection) resetFunction.apply();
    if(pendingSubSection && pendingSubSection.length>0)
    {
        pendingSubSection="";
    }
}


function onContentButtonClick()
{
    var rootVal = $.address.value().split("/")[1];
    var gotoAddr = rootVal+"/"+$(this).attr("data-content");

    $.address.value(gotoAddr);
    $.address.update();
}

// what happens when the page is resized? THIS IS WHAT HAPPENS!
function resizeReposition()
{
    $(".content, .fullHeightListener").height($(window).height());
    if(addressInitialized)tm.onScrollFinished();
}

function onWindiwResize()
{
    resizeReposition();
}


var tm;
var tMenu;
var visibleArrow;
var addressInitialized = false;
var pendingSection;
var pendingSubSection;

$(document).ready(function(e) {

    $("#container").fadeIn();

    tm = new xylem.TransitionManager($('.must'),$(window),onSectionChange,onSectionChangeFinished);
    tm.initialize();

    resizeReposition();
    $(window).resize(onWindiwResize);
    //$(".contentButton").click(onContentButtonClick);

    $.address.init(function(e){
        addressInitialized = true;
        //initializes the page
        $(window).trigger('scroll');
    }).change(onAddressChange);
    initializza();
    brand_height=$("#l_Blog").height();
    var height_content=(brand_height/2)-100;
    if(brand_height>"700"){
        toDivide=brand_height-700;
    }
    $("#l_Blog .contentOuter").css('height',height_content+'px');
});
