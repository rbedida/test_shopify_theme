var storage = $.localStorage;


/************************** Start Custom Theme Option ***************************************/
 function getBaseURL() {
        var loc = window.location;
        var baseURL = loc.protocol + "//" + loc.hostname;
        if (typeof loc.port !== "undefined" && loc.port !== "") baseURL += ":" + loc.port;
        // strip leading /
        var pathname = loc.pathname;
        if (pathname.length > 0 && pathname.substr(0,1) === "/") pathname = pathname.substr(1, pathname.length - 1);
        var pathParts = pathname.split("/");
        if (pathParts.length > 0) {
            for (var i = 0; i < pathParts.length; i++) {
                if (pathParts[i] !== "") baseURL += "/" + pathParts[i];
            }
        }
        return baseURL;
    }
$(document).ready(function(e){ 


var getUrlParameterr = function getUrlParameterr(sParam) {
    var sPageURL = window.location.search.substring(1),
        sURLVariables = sPageURL.split('&'),
        sParameterName,
        i;

    for (i = 0; i < sURLVariables.length; i++) {
        sParameterName = sURLVariables[i].split('=');

        if (sParameterName[0] === sParam) {
            return sParameterName[1] === undefined ? true : decodeURIComponent(sParameterName[1]);
        }
    }
};
/*landing page*/
var demo_theme = getUrlParameterr('demo-theme');
if(demo_theme != null){
  if(demo_theme == "themecolor2"){
    storage.set("box-layout", false);
    storage.set("theme_color", "#fac800");
    storage.set("theme_color_2", "#000800");
    setCustomeTheme();
  }
  if(demo_theme == "themecolor3"){
    storage.set("box-layout", false);
    storage.set("theme_color", "#E40046");
    storage.set("theme_color_2", "#000800");
    setCustomeTheme();
  }
  if(demo_theme == "themecolor4"){
    storage.set("box-layout", false);
    storage.set("theme_color", "#188C14");
    storage.set("theme_color_2", "#000800");
    setCustomeTheme();
  }
  if(demo_theme == "box-width"){
    storage.set("box-layout", true);
    storage.set("theme_color", "");
    storage.set("theme_color_2", "");
    setCustomeTheme();
  }
}
/*landing page*/
  function getUrlVars(){
      var vars = [], hash;
      var hashes = window.location.href.slice(window.location.href.indexOf('?') + 1).split('&');
      for(var i = 0; i < hashes.length; i++){
          hash = hashes[i].split('=');
          vars.push(hash[0]);
          vars[hash[0]] = hash[1];
      }
      return vars;
  }//function getUrlVars()

  /******start init*******/
var path_custom_theme = "";
  $('link').each(function(){
    var rel = $(this).attr('rel');
    if(rel == "stylesheet"){
      var str1 = $(this).attr('href');  
      var str2 = "theme-custom.css";
      if(str1.indexOf(str2) != -1){
           path_custom_theme = str1;
      }      
    }
});

  var urll = getBaseURL();
  var cssurl = urll.replace('/index.php','');
  var cssPath = path_custom_theme;
  var demo_theme = getUrlVars()["demo-theme"];

  $('#themecolor1').minicolors();
  $('#themecolor2').minicolors();
  $('#themebgcolor2').minicolors();
  $('#themebodybgcolor').minicolors();
  $('#themeCustomTitleColor').minicolors();
  
  /******end init*******/
  function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  
  function replaceAll(str, find, replace) {
    return str.replace(new RegExp(escapeRegExp(find), 'g'), replace);
  }
  
   function idealTextColor(bgColor) {

   var nThreshold = 105;
   var components = getRGBComponents(bgColor);
   var bgDelta = (components.R * 0.299) + (components.G * 0.587) + (components.B * 0.114);

   return ((255 - bgDelta) < nThreshold) ? "#000000" : "#ffffff";   
  }

  function getRGBComponents(color) {       

      var r = color.substring(1, 3);
      var g = color.substring(3, 5);
      var b = color.substring(5, 7);

      return {
         R: parseInt(r, 16),
         G: parseInt(g, 16),
         B: parseInt(b, 16)
      };
  }

  function setCustomeTheme(){
    $.get( cssPath+"theme-custom.css", function(data) {
     $('.tvcms-custom-theme').html('');
     if (storage.get("theme_color") != '' && storage.get("theme_color") != undefined) {
        var TextColor1 = idealTextColor(storage.get("theme_color"));
        data = replaceAll(data,'#maincolor1',storage.get("theme_color"));
      	data = replaceAll(data,'#maincolortext1',TextColor1);
    
        $(".tvcms-custom-theme").html( "<style>"+data+"</style>");
     }
     if (storage.get("theme_color_2") != '' && storage.get("theme_color_2") != undefined) {
        var TextColor2 = idealTextColor(storage.get("theme_color_2"));
        data = replaceAll(data,'#maincolor2',storage.get("theme_color_2"));
        data = replaceAll(data,'#maincolortext2',TextColor2);
       
        $(".tvcms-custom-theme").html( "<style>"+data+"</style>");
     }
    });
  }
  
  function setCustomCssValues(dataResult) {
    var TextColor1 = idealTextColor(storage.get("theme_color"));
    var TextColor2 = idealTextColor(storage.get("theme_color_2"));

    dataResult = replaceAll(dataResult, '#maincolor1', storage.get("theme_color"));
    dataResult = replaceAll(dataResult, '#maincolor2', storage.get("theme_color_2"));
    dataResult = replaceAll(dataResult, '#maincolortext1', TextColor1);
    dataResult = replaceAll(dataResult, '#maincolortext2', TextColor2);

    var AltTextColor1 = (TextColor1 == '#000000') ? '#ffffff' : "#000000";
    var AltTextColor2 = (TextColor2 == '#000000') ? '#ffffff' : "#000000";
    dataResult = replaceAll(dataResult, '#altcolortext1', AltTextColor1);
    dataResult = replaceAll(dataResult, '#altcolortext2', AltTextColor2);
    $('.tvcms-custom-theme .custom-css').remove('');
    $(".tvcms-custom-theme").append("<div class='custom-css'><style>" + dataResult + "</style><div>");
  }
  
  function setBoxLayout(obj){
      //if($(obj).find('.toggle.btn.btn-default').hasClass('off')){
      if($(obj).prop("checked") == true){
          $('.tv-main-div').addClass('tv-box-layout container');
          $('.tv-main-div').removeClass('tv-full-layout');

          $('.tvtheme-background-patten, .tvtheme-background-color').show();
          if(storage.get("theme-bg-status")){
            $('body').css('background-image',storage.get("theme-bg-pattern"));
            $('body').css('background-color','');
          }else{
            $('body').css('background-color', storage.get("theme-bg-color"));
            $('body').css('background-image', "none");
          }
          storage.set("box-layout", true);//save localStorage
      }else{
          $('body').css('background-image', "none");
          $('.tv-main-div').addClass('tvcms-full-layout');
          $('.tv-main-div').removeClass('tv-box-layout container');

          $('.tvtheme-background-patten, .tvtheme-background-color').hide();
          storage.set("box-layout", false);//save localStorage
      }
  }
  function getPattenSetting(obj){
      // $(obj).addClass('active');
      $('.tvtheme-pattern-image').each(function(){
        if ($(this).css('background-image') == storage.get("theme-bg-pattern")) {
          $(this).addClass('active');
        }
      });
      $('body').css('background-image',storage.get("theme-bg-pattern"));
      $('body').css('background-color','');
  }
  function getBgColorSetting(obj){
    $('body').css('background-color', storage.get("theme-bg-color"));
    $('body').css('background-image', "");
    obj.parent().find('.minicolors-swatch-color').css('background-color',storage.get("theme-bg-color"));
  }
  function getCustomSetting(){
    if(!storage.get("themeControl")){
          resetCustomSetting();
      }
      $('.tvselect-theme #select_theme option[value="' + storage.get("theme") + '"]').prop('selected', true);
      setCustomeTheme();
    if($('.tvselect-theme #select_theme').val().match(/theme_custom/g)){
      $('.tvtheme-color-one').show();
      $('#themecolor1').parent().find('.minicolors-swatch-color').css('background-color',storage.get("theme_color"));
      $('#themecolor2').parent().find('.minicolors-swatch-color').css('background-color',storage.get("theme_color_2"));
    }else{
      $('.tvtheme-color-one').hide();
    }
    if(storage.get("box-layout")){
      var obj = $(".tvtheme-box-layout-option");
      setBoxLayout(obj);
      if(storage.get("theme-bg-status")){
        getPattenSetting($('.tvtheme-pattern-image'));
      }else{
        getBgColorSetting($('#themebgcolor2'));
      }
      obj.trigger('click');
    }else{
      $('.tvtheme-background-patten, .tvtheme-background-color').hide();
    }
      

    if(storage.get("menu-sticky")){
      // $('.tvtheme-menu-sticky-option').trigger('click');
      $('.tvtheme-menu-sticky .tvtheme-option').trigger('click');

    }
  }
  function resetCustomSetting(){
      storage.removeAll();
      storage.set("themeControl", true);
      storage.set("theme", "");
      storage.set("theme_color", "");
      storage.set("theme_color_2", "");
      storage.set("box-layout", false);
      storage.set("menu-sticky", true);
      storage.set("themeColor1", '#fff');//default color1
      storage.set("themeColor2", '#fff');//default color1
      var urll = getBaseURL();
      var cssurl = urll.replace('/index.php','');
      /* var cssPathpattern = cssurl + '/image/catalog/themevolty/pattern/pattern14.png'; */
      /* var cssPathpattern = 'https://www.themevolty.com/demo/opencart/OPC_200/OPC_electronic_big_store_201/image/catalog/themevolty/pattern/pattern28.png'; */
      var cssPathpattern = 'pattern1.png';
      storage.set("theme-bg-pattern", "url("+ cssPathpattern +")");// save storagesave storage
      storage.set("theme-bg-color", '#000');// default color2
      storage.set("theme-bg-status", true);// patten bg dafault on box layout on
      storage.set("theme-body-bgcolor-status", false);
      storage.set("theme-body-bgcolor-effect", '');
      storage.set("theme-body-bgcolor", "");
      storage.set("theme-body-bgimage", "");
      storage.set("theme-custom-font-1", "");
      storage.set("theme-custom-font-link-1", "");
      storage.set("theme-custom-font-2", "");
      storage.set("theme-custom-font-link-2", "");
      storage.set("theme-title-color", "");
  }
  $(window).load(function(){
    getCustomSetting();
     getCustomFontSettingOnPageLoad();
  });
  
$(document).on('click','.tvcmstheme-control .tvtheme-control-icon', function() {
  var themeOptionWrapper = $('.tvcmstheme-control .tvtheme-control-wrapper');
  if(themeOptionWrapper.hasClass('open')){
    themeOptionWrapper.removeClass('open');
    $('.tvcmstheme-control').removeClass('open');
    $('body').removeClass('option-open');
  }else{
    themeOptionWrapper.addClass('open');
    $('.tvcmstheme-control').addClass('open');
    $('body').addClass('option-open');
  }
});
$(document).on('click','.full-wrapper-backdrop', function() {
    var themeOptionWrapper = $('.tvcmstheme-control .tvtheme-control-wrapper');
    themeOptionWrapper.removeClass('open');
    $('.tvcmstheme-control').removeClass('open');
    $('body').removeClass('option-open');
});

  $('.tvselect-theme #select_theme').on('change',function(e){
      e.preventDefault();
      var themeVal      = $(this).val();
      var themeColorVal = $('option:selected', this).attr('data-color');
      var themeColorVal_2 = $('option:selected', this).attr('data-color-two');
      storage.set("theme", themeVal);//save localStorage
      storage.set("theme_color", themeColorVal);//save localStorage
      storage.set("theme_color_2", themeColorVal_2);//save localStorage
      $('.tvtheme-color-one').hide();
      if(themeVal == ""){
        $('.tvcms-custom-theme').html("");
        $('.minicolors .themecolor1').hide();
        $('.minicolors .themecolor2').hide();
      }else if(themeVal.match(/theme_custom/g)){
          $('.tvtheme-color-one').show();
          var theme_color = $('#themecolor1').val();
          var theme_color_2 = $('#themecolor2').val();
          storage.set("theme_color", theme_color);
          storage.set("theme_color_2", theme_color_2);
          setCustomeTheme();
      }else{
          setCustomeTheme();
      }
  });
  $('#themecolor1').on('change',function(e){
    var theme_color = $(this).val();
    storage.set("theme_color", theme_color);
     setCustomeTheme();
  });
  $('#themecolor2').on('change',function(e){      
    var theme_color_2 = $(this).val();
    storage.set("theme_color_2", theme_color_2);
     setCustomeTheme();
  });
  $(document).on('click','.tvtheme-box-layout-option', function() {
    setBoxLayout(this);
  }); 
  $(document).on('click','.tvtheme-pattern-image', function(e) {
      console.log($(this));
      $('.tvtheme-pattern-image').removeClass('active');
        $(this).addClass('active');
        $('body').css('background-image',$(this).css('background-image'));
        storage.set("theme-bg-pattern", $(this).css('background-image'));//save localStorage
        $('body').css('background-color','');
        storage.set("theme-bg-status",true);
  });
  $('#themebgcolor2').on('change',function(e){
  $('body').css('background-color', $(this).val());
      $('body').css('background-image', "");     
      storage.set("theme-bg-status", false);
      storage.set("theme-bg-color", $(this).val());
  });
  function getCustomFontSettingOnPageLoad(){

    if (storage.get("theme-body-bgcolor-status") == true) {
      $('.tvtheme-body-background-option').trigger('click');
      $('.tvtheme-body-bgcolor').show();
      $('.tvtheme-body-background-patten').show();

      if (storage.get("theme-body-bgcolor-effect").trim() == 'color') {

        $('.tv-main-div').css('background-color', storage.get("theme-body-bgcolor"));
        $('#themebodybgcolor').val(storage.get("theme-body-bgcolor"));
        $('#themebodybgcolor').parent().find('.minicolors-swatch-color').css('background-color',storage.get("theme-body-bgcolor"));

      } else{
        $('.tv-main-div').css('background-image',storage.get('theme-body-bgimage'));
        storage.get('theme-body-bgimage');
      }
    } else {
      $('.tvtheme-body-bgcolor').hide();
      $('.tvtheme-body-background-patten').hide();
    }
    setCustomeFontTheme(1);//title font 1
    setCustomeFontTheme(2);//body font 2
    setCustomeFontTheme(3);//title color 3
  }
  $(document).on('click','.tvtheme-body-background-option', function() {

    if ($(this).prop("checked") == true) {
      $('.tvtheme-body-bgcolor').show();
      $('.tvtheme-body-background-patten').show();
      var val = storage.get("theme-body-bgcolor");
      $('.tv-main-div').css('background-color', val);
      storage.set("theme-body-bgcolor-status", true);
    } else {
      $('.tvtheme-body-bgcolor').hide();
      $('.tvtheme-body-background-patten').hide();
      $('.tv-main-div').removeAttr('style');
      storage.set("theme-body-bgcolor-status", false);
    }
  });
  $('#themebodybgcolor').on('change',function(e){
    $('.tv-main-div').removeAttr('style');
      $('.tv-main-div').css('background-color', $(this).val());
      storage.set("theme-body-bgcolor", $(this).val());
      storage.set("theme-body-bgcolor-effect", 'color');
  });
  $(document).on('click','.tvtheme-body-pattern-image', function(e) {
    $('.tvtheme-body-pattern-image').removeClass('active');
      $('.tv-main-div').removeAttr('style');
      $(this).addClass('active');
      console.log($(this).attr('data-img'));
      var tmp = $(this).attr('data-img');
      $('.tv-main-div').css('background-image',$(this).css('background-image'));
      storage.set("theme-body-bgimage", $(this).css('background-image'));//save localStorage
      storage.set("theme-body-bgcolor-effect", 'image');
  });
  
  $('.tvselect-title-font-1 #select_title_font_1').on('change',function(e){
    var font_title = $(this).val();
    var font_link = $(this).find('option:selected').attr('data-font-link');
    storage.set("theme-custom-font-1", font_title);
    storage.set("theme-custom-font-link-1", font_link);
    setCustomeFontTheme(1);
  });
  $('.tvselect-title-font-2 #select_title_font_2').on('change',function(e){
    var font_title = $(this).val();
    var font_link = $(this).find('option:selected').attr('data-font-link');
    storage.set("theme-custom-font-2", font_title);
    storage.set("theme-custom-font-link-2", font_link);
    setCustomeFontTheme(2);
  });
  $('#themeCustomTitleColor').on('change',function(e){
    storage.set("theme-title-color", $(this).val());
    setCustomeFontTheme(3);
  });
  function setCustomeFontTheme($dataCall){
    var returnData ="";
    /******************Title Font********************/
    if (storage.get("theme-custom-font-1") != undefined && storage.get("theme-custom-font-1") != '' && $dataCall == 1) {
      $('.tvselect-title-font-1-select').val(storage.get("theme-custom-font-1"));
    
        var link_1 = '';
        var data =".tvcms-main-title .tvmain-title h2,#newsletter_block_popup .block_content .newsletter_title h3,.tv-category-title-wrapper h4{font-family: '#fontFamily1', sans-serif;}";
        data = replaceAll(data,'#fontFamily1', storage.get("theme-custom-font-1"));
        link_1 = '@import url(\''+storage.get("theme-custom-font-link-1")+'\');';
        returnData += link_1+' '+data;
        // $(".tvcms-custom-font").html($(".tvcms-custom-font").html()+"<style>"+returnData+"</style>");
        $('.tvcms-custom-font-1').html("<style>"+returnData+"</style>");
    } else if (storage.get("theme-custom-font-1") == '') {
      $('.tvcms-custom-font-1').html('');
    }
    /******************title color********************/
    if (storage.get("theme-title-color") != undefined &&  storage.get("theme-title-color") != ''  && $dataCall == 3) {
        var data = ".tvcms-main-title .tvmain-title h2,#newsletter_block_popup .block_content .newsletter_title h3,.tv-category-title-wrapper h4{color: #customTitleColor;}";
        data = replaceAll(data,'#customTitleColor',storage.get("theme-title-color"));
        returnData = data;
        $('#themeCustomTitleColor').val(storage.get("theme-title-color"));
        $('#themeCustomTitleColor').parent().find('.minicolors-swatch-color').css('background-color',storage.get("theme-title-color"));
        // $(".tvcms-custom-font").html($(".tvcms-custom-font").html()+"<style>"+returnData+"</style>");
        $('.tvcms-custom-color').html('<style>'+returnData+'</style>');
    } else if (storage.get("theme-title-color") == '') {
        $('.tvcms-custom-color').html('');
    }
    /******************Body Font********************/
    if (storage.get("theme-custom-font-2") != undefined && storage.get("theme-custom-font-2") != '' && $dataCall == 2) {
      $('.tvselect-title-font-2-select').val(storage.get("theme-custom-font-2"));
     
        var link_2 = '';
        var data = "body,.tvcmstestimonial-title a,.tvproduct-wrapper .tvproduct-name .product-title a h6,.tvall-page-top-title h1,.tvbreadcrumb-container-wrapper a,.tvall-inner-btn,.tvall-inner-btn-two,#compare-modal .tvcompare-product-title,#compare-modal .tvproduct-compare-remove,.tvcart-table-container .tvproduct-heading,.tvbreadcrumb-container-wrapper span,.tvsearch-result .product-price-and-shipping .price,.tvsearch-result .product-price-and-shipping .regular-price,.tvheader-add-to-cart .tvcart-view-checkout-btn .tvaad-to-cart-Checkout-btn,.tvcart-table-container thead tr th,.tv-single-product-summary .tv-single-subtitle {font-family: '#fontFamily2', sans-serif;}";


        data = replaceAll(data,'#fontFamily2',storage.get("theme-custom-font-2"));
        link_2 = '@import url(\''+storage.get("theme-custom-font-link-2")+'\');';
        returnData = link_2+' '+data;
        // $(".tvcms-custom-font").html($(".tvcms-custom-font").html()+"<style>"+returnData+"</style>");
        $('.tvcms-custom-font-2').html('<style>'+returnData+'</style>');
    } else if (storage.get("theme-custom-font-2") == '') {
      $('.tvcms-custom-font-2').html('');
    }
  }

  $(".tvcms-custom-font-1").html('');
  $(".tvcms-custom-font-2").html('');
  $(".tvcms-custom-color").html('');
    // $('.tvtheme-menu-sticky-option').on('click',function(e){
    //   if($(this).find('.toggle.btn.btn-default').hasClass('off')){
    //     $('#header').addClass('sticky');
    //     storage.set("menu-sticky", true);//save localStorage
    //   }else{
    //     $('#header').removeClass('sticky');
    //     $('#wrapper').css('margin-top', '0px');
    //     storage.set("menu-sticky", false);//save localStorage
    //   }
    // });
    
  $(document).on('click','.tvtheme-menu-sticky .tvtheme-option', function(e) {
      var obj = $(this).find('#tvtheme-menu-sticky-id');
      // if($(this).find('.toggle.btn.btn-default').hasClass('off')){
      if(obj.prop("checked") == true){
        storage.set("menu-sticky", true);//save localStorage
      }else{
        storage.set("menu-sticky", false);//save localStorage  
      }
  });
  $(document).on('scroll', function(){
    // var checkMenuSticky = $('body').attr('data-menu-sticky');
    var mobileViewSize =991;
    var stickyClass = '.desktop-megamenu';
    if (storage.get("menu-sticky") == true) {
      var startMenuStickyHeight = 900;
      var scrollHeight = $(document).scrollTop();
      if (document.body.clientWidth > mobileViewSize) {
        if (scrollHeight > startMenuStickyHeight) {
          $(stickyClass).addClass('sticky');
          $('#MainContent').css('margin-top', $(stickyClass).height()+'px');
        } else{
          $(stickyClass).removeClass('sticky');
          $('#MainContent').css('margin-top','0px');
        }
      }
    }
    if (!$(stickyClass).hasClass('sticky')) {
      $('#MainContent').css('margin-top','0px');
    }
  });
  $(document).on('click','.tvtheme-control-reset', function(e) {
      resetCustomSetting();
      location.reload(); 
  });
});


/************************** End Custom Theme Option ***************************************/