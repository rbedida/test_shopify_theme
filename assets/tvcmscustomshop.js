var storage = $.localStorage,
    compare = {},
    total_compare = 3;

function compare_to_table(e) {
    if (Object.keys(e).length <= 0) return "";
    var t = "",
        a = 0,
        o = Object.keys(e).length - 1,
        i = o > 0 ? 90 / Object.keys(e).length : 90,
        n = "";
    for (a = 0; a <= o; a++) {
        (r = e[a]).compare_at_price > r.price && !0, n = n + '<th class="jsitem-row tvproduct-compare-remove ' + r.handle + '"  id="product-' + r.id + '"><button type="button" class="close btn jsremove-compare center-block" aria-label="Close" data-handle="' + r.handle + '"> Remove <i class="fa fa-times" aria-hidden="true"></i></button></th>', 0 == a && (t += "<tr>", t += '<th width="15%" class="product-name" >Product Name</th>'), t = t + '<td width="' + i + '%"  class=" tvcompare-product-title  ' + r.handle + ' jsgrid-link__title"> ' + r.title + "  </td>", a >= o && (t += "</tr>")
    }
    for (a = 0; a <= o; a++) {
        (r = e[a]).compare_at_price > r.price && !0, 0 == a && (t += "<tr>", t += '<th width="15%" class="product-name " >Product Image</th>'), t = (t = t + '<td width="' + i + '%" class="jsitem-row tvcompare-product-image ' + r.handle + '" id="product-' + r.variants[0].id + '"> <img src="' + r.featured_image + '"  width="150" alt="" class="featured-image"/> <div class="product-price product_price"> ') + '<span class="price-sale"><span class="money" data-currency-' + Currency.currentCurrency + '="' + convert_currency(r.price, "11") + '">' + convert_currency(r.price, "11") + "</span></span>", convert_currency(r.compare_at_price, "nosymbol") > 0 && (t = t + '<span class="visually-hidden">Regular price</span> <s>' + convert_currency(r.compare_at_price, "11") + "</s>"), t += "</div>", r.variants.length > 1 ? t = t + '<a class="tvall-inner-btn" href="#" onclick="location.href=\'/products/' + r.handle + "'\">Select options</a>" : (t = (t = (t = t + '<form  action="/cart/add" method="post" class="variants clearfix" id="jscart-form-' + r.variants[0].id + '">') + '<input type="hidden" name="id" value="' + r.variants[0].id + '" />') + '<a href="#" title="Add to Cart" data-pid="' + r.variants[0].id + '" class="add-to-cart tvall-inner-btn">Add to Cart</a>', t += "</form>"), t = t + '<p   class="' + r.handle + ' jsgrid-link__title hidden"> ' + r.title + "  </p>", t += " </td>", a >= o && (t += "</tr>")
    }
    for (a = 0; a <= o; a++) {
        (r = e[a]).compare_at_price > r.price && !0, 0 == a && (t += "<tr>", t += '<th width="15%" class="product-name" >Product Description</th>'), t = t + '<td width="' + i + '%" class=" tvcompare-product-desc ' + r.handle + ' "> <p class="description-compare"> ' + r.description.replace(/(<([^>]+)>)/gi, "").split(" ").splice(0, 15).join(" ") + "... </p> </td>", a >= o && (t += "<tr>")
    }
    for (a = 0; a <= o; a++) {
        var r;
        (r = e[a]).compare_at_price > r.price && !0, 0 == a && (t += "<tr>", t += '<th width="15%" class="product-name tvcompare-product-avaibal" >  Availability  </th>');
        r.available ? window.available_stock : window.unavailable_stock;
        t = t + '<td   width="' + i + '%" class="available-stock ' + r.handle + '"> <p> Available </p> </td>', a >= o && (t += "<tr>")
    }
    $(".th-compare").html("<td>Action</td>" + n), $("#table-compare").html(t), $(document).on("click", ".add-to-cart", function(e) {
        if (e.preventDefault(), "disabled" != $(this).attr("disabled")) {
            var t = $(this).parents(".jsitem-row"),
                a = $(t).attr("id");
            a = a.match(/\d+/g);
            var o = $("#jscart-form-" + a + " select[name=id]").val();
            o || (o = $("#jscart-form-" + a + " input[name=id]").val());
            var i = $("#jscart-form-" + a + " input[name=quantity]").val();
            i || (i = 1), compareAjaxAddToCart(o, i, $(t).find(".featured-image").attr("src"), $(t).find(".jsgrid-link__title").text(), $(t).find(".product_price span.money").text())
        }
        return !1
    })
}

function compareAjaxAddToCart(t, a, o, i, n) {
    $.ajax({
        type: "post",
        url: "/cart/add.js",
        data: "quantity=" + a + "&id=" + t,
        dataType: "json",
        beforeSend: function() {
            $(".jsajax-success-compare-modal").fadeOut(500), showLoading()
        },
        success: function(e) {
            hideLoading(), showModal(".jsajax-success-modal"), $(".jsajax-success-modal").find(".jsajax-product-image").attr("src", o), $(".jsajax-success-modal").find(".jsadded-to-wishlist").hide(), $(".jsajax-success-modal").find(".jsajax-product-title").text(i), $(".jsajax-success-modal").find(".jsajax_price").text(n), updateDropdownCart()
        },
        error: function(t, a) {
            hideLoading(), $(".jsajax-error-message").text(e.parseJSON(t.responseText).description), showModal(".jsajax-error-modal")
        }
    })
}

function modal_compare(e) {
    if (!$.isEmptyObject(e)) {
        var t = [],
            a = 0,
            o = Object.keys(e).length - 1;
        $.each(e, function(e, i) {
            var n = "/products/" + i + ".js";
            "" != $.trim(i) && jQuery.getJSON(n, function(e) {
                t[a] = e, a >= o && compare_to_table(t), a += 1
            })
        }), $("#jsmodal-compare").fadeIn(500)
    }
}
storage.isSet("compare") ? compare = storage.get("compare") : storage.set("compare", {}), $(".swatch :radio").change(function() {
    var e = $(this).closest(".swatch").attr("data-option-index"),
        t = $(this).val();
    $(this).closest("form").find(".single-option-selector").eq(e).val(t).trigger("change")
}), $(window).load(function() {
    {
        function e() {
            $(".hb-animate-element:in-viewport").each(function(e) {
                var t = $(this);
                t.hasClass("hb-in-viewport") || setTimeout(function() {
                    t.addClass("hb-in-viewport")
                }, 100 * e)
            })
        }
        $(document).scroll(function() {
            e()
        }), $(window).load(function() {
            e()
        })
    }
}), Shopify.optionsMap = {}, Shopify.updateOptionsInSelector = function(e) {
    switch (e) {
        case 0:
            var t = "root",
                a = $(".single-option-selector:eq(0)");
            break;
        case 1:
            t = $(".single-option-selector:eq(0)").val(), a = $(".single-option-selector:eq(1)");
            break;
        case 2:
            t = $(".single-option-selector:eq(0)").val();
            t += " / " + $(".single-option-selector:eq(1)").val();
            a = $(".single-option-selector:eq(2)")
    }
    var o = a.val();
    a.empty();
    var i = Shopify.optionsMap[t];
    if (i && i.length) {
        for (var n = 0; n < i.length; n++) {
            var r = i[n],
                s = $("<option></option>").val(r).html(r);
            a.append(s)
        }
        $('.swatch[data-option-index="' + e + '"] .swatch-element').each(function() {
            -1 !== $.inArray($(this).attr("data-value"), i) ? $(this).removeClass("soldout").show().find(":radio").removeAttr("disabled", "disabled").removeAttr("checked") : $(this).addClass("soldout").hide().find(":radio").removeAttr("checked").attr("disabled", "disabled")
        }), -1 !== $.inArray(o, i) && a.val(o), a.trigger("change")
    }
}, Shopify.linkOptionSelectors = function(e) {
    for (var t = 0; t < e.variants.length; t++) {
        var a = e.variants[t];
        if (a.available) {
            if (Shopify.optionsMap.root = Shopify.optionsMap.root || [], Shopify.optionsMap.root.push(a.option1), Shopify.optionsMap.root = Shopify.uniq(Shopify.optionsMap.root), e.options.length > 1) {
                var o = a.option1;
                Shopify.optionsMap[o] = Shopify.optionsMap[o] || [], Shopify.optionsMap[o].push(a.option2), Shopify.optionsMap[o] = Shopify.uniq(Shopify.optionsMap[o])
            }
            if (3 === e.options.length) {
                o = a.option1 + " / " + a.option2;
                Shopify.optionsMap[o] = Shopify.optionsMap[o] || [], Shopify.optionsMap[o].push(a.option3), Shopify.optionsMap[o] = Shopify.uniq(Shopify.optionsMap[o])
            }
        }
    }
    Shopify.updateOptionsInSelector(0), e.options.length > 1 && Shopify.updateOptionsInSelector(1), 3 === e.options.length && Shopify.updateOptionsInSelector(2), $(".single-option-selector:eq(0)").change(function() {
        return Shopify.updateOptionsInSelector(1), 3 === e.options.length && Shopify.updateOptionsInSelector(2), !0
    }), $(".single-option-selector:eq(1)").change(function() {
        return 3 === e.options.length && Shopify.updateOptionsInSelector(2), !0
    })
}, $(document).on("click", ".jstvsearch-btn-wrap", function(e) {
    e.preventDefault(), $(".jstvsearch-main-box").show()
}), $(document).on("keyup", ".jstvsearch-input-box", function(e) {
    var t = $(this).val(),
        a = "";
    if (t.length > 1) {
        var o = "/search?type=product&q=*" + t + "*";
        $.getJSON(o + "&view=json", function(e) {
            a += '<div class="tvcmssearch-dropdown clearfix">', $.each(e.results, function(e, t) {
                a += '<div class="tvsearch-all-dropdown-wrapper">', a += '<div class="tvsearch-dropdown-wrapper">', a += '<a href="' + t.url + '">', a += '<div class="tvsearch-dropdown-img-block">', a += '<img src="' + t.thumbnail + '" alt="">', a += "</div>", a += '<div class="tvsearch-dropdown-content-box">', a += '<div class="tvsearch-dropdown-title">' + t.title + "</div>", a += '<div class="jsproduct-price-and-shipping product-price-and-shipping">', a += '<span class="price">' + t.price + "</span>", 0 != t.sale && (a += '<span class="regular-price">' + t.sale + "</span>"), a += "</div>", a += "</div>", a += "</a>", a += "</div>", a += "</div>"
            }), 0 == e.results_count && (a += "Product is not available"), e.results_count > 15 && (a += '<div class="tvsearch-more-search-wrapper clearfix">', a += '<div id="jslivesearch" class="tvsearch-more-search tvall-inner-btn">More Result</div>', a += "</div>"), a += "</div>", $("#jssearchresult").html(a)
        })
    } else a += '<div class="tvcmssearch-dropdown clearfix">', a += "Minimum two character enter", a += "</div>", $("#jssearchresult").html(a)
}), $(document).on("click", "#jslivesearch", function(e) {
    $(".tvsearch-form").submit()
}), $(document).on("click", ".jscompare", function(e) {
    e.preventDefault(), showLoading();
    var t = $(this),
        a = $(this).data("pid");
    compare = storage.get("compare"), $.isEmptyObject(compare) && (compare = {});
    var o = !0;
    if (Object.keys(compare).length >= total_compare) modal_compare(compare);
    else {
        for (var i = 1; i <= 8; i++) {
            if ("" == compare["p" + i] || null == compare["p" + i]) {
                compare["p" + i] = a;
                break
            }
            if (compare["p" + i] == a) {
                t.addClass("added"), o = !1, modal_compare(compare);
                break
            }
        }
        o && (storage.set("compare", compare), modal_compare(compare), t.addClass("add-success"), $("[data-pid='" + a + "']").addClass("added"))
    }
    hideLoading()
}), $(document).on("click", ".jsremove-compare", function(e) {
    e.preventDefault();
    var t = $(this).data("handle");
    $("." + t).fadeOut(600).remove(), $("[data-pid='" + t + "']").removeClass("added add-success"), $.each(compare, function(e, a) {
        a == t && (compare[e] = "", delete compare[e])
    }), storage.set("compare", compare)
});
var cookieName = "wishlistList";

function updatePricingQuickview() {
    var e = /([0-9]+[.|,][0-9]+[.|,][0-9]+)/g,
        t = $(".package .jsquick-view .jstvcmsquickview-Price-amount").text().match(e);
    if (t || (e = /([0-9]+[.|,][0-9]+)/g, t = $(".package .jsquick-view .jstvcmsquickview-Price-amount").text().match(e)), t) {
        var a = t[0],
            o = a.replace(/[.|,]/g, "") * parseInt($(".package .jsquick-view input[name=quantity]").val()),
            i = Shopify.formatMoney(o, window.money_format);
        e = /([0-9]+[.|,][0-9]+[.|,][0-9]+)/g, i.match(e) || (e = /([0-9]+[.|,][0-9]+)/g), i = i.match(e)[0];
        var n = new RegExp(a, "g"),
            r = $(".package .jsquick-view #jsQProductPrice").html().replace(n, i);
        $(".package .jsquick-view .jstotal-price span").html(r)
    }
}

function createQuickViewVariants(e, t) {
    if (e.variants.length > 1) {
        for (var a = 0; a < e.variants.length; a++) {
            var o = e.variants[a],
                i = '<option value="' + o.id + '">' + o.title + "</option>";
            t.find("form.variants > select").append(i)
        }
        1 == e.options.length && $(".selector-wrapper:eq(0)").prepend("<label>" + e.options[0].name + "</label>"), t.find("form.variants .selector-wrapper label").each(function(t, a) {
            $(this).html(e.options[t].name)
        })
    } else {
        t.find("form.variants > select").remove();
        var n = '<input type="hidden" name="id" value="' + e.variants[0].id + '">';
        t.find("form.variants").append(n)
    }
}

function loadQuickViewSlider(e, t) {
    var a = Shopify.resizeImage(e.featured_image, "large");
    if (t.find(".jsquickview-featured-image").append('<a href="' + e.url + '"><img  class="jsquickchangemage" src="' + a + '" alt="' + e.title + '" title="' + e.title + '"/><div style="height: 100%; width: 100%; top:0px; left:-260px; z-index: 2000; position: absolute; display: none; background: url(' + window.loading_url + ') 50% 50% no-repeat;"></div></a>'), e.images.length > 1) {
        var o = t.find(".tvmore-view-wrapper ul");
        for (i in e.images) {
            var n = '<li><a href="javascript:void(0)" data-image="' + Shopify.resizeImage(e.images[i], "large") + '"><img src="' + Shopify.resizeImage(e.images[i], "small") + '" alt="" /></a></li>';
            o.append(n)
        }
        o.find("a").click(function() {
            var e = t.find(".jsquickview-featured-image img"),
                a = t.find(".jsquickview-featured-image div");
            e.attr("src") != $(this).attr("data-image") && (e.attr("src", $(this).attr("data-image")), a.show(), e.load(function(e) {
                a.hide(), $(this).unbind("load"), a.hide()
            }))
        }), o.hasClass("quickview-more-views-owlslider"), initQuickViewMoreview(o)
    } else t.find(".tvmore-view-wrapper").remove()
}

function initQuickviewAddToCart() {
    $(".package .jsquick-view .jsadd-to-cart-btn").length > 0 && $(".package .jsquick-view .jsadd-to-cart-btn").click(function() {
        var e = $(".package .jsquick-view select[name=id]").val();
        e || (e = $(".package .jsquick-view input[name=id]").val());
        var t = $(".package .jsquick-view input[name=quantity]").val();
        t || (t = 1);
        var a = $(".package .jsquick-view .jstv-quick-view-product-title a").html();
        doAjaxAddToCart(e, t, $(".package .jsquick-view .jsquickview-featured-image img").attr("src"), a, $(".package .jsquick-view .jstotal-price span span").html()), closeQuickViewPopup(), $(".package .jsquick-view").removeClass("open-in"), $(".package .jsquick-view").removeClass("option-loader")
    })
}

function closeQuickViewPopup() {
    $(".package .jsquick-view").fadeOut(500)
}

function initQuickViewMoreview(e) {
    e && (e.owlCarousel({
        loop: !1,
        dots: !1,
        nav: !1,
        responsive: {
            0: {
                items: 3
            },
            600: {
                items: 3
            },
            1000: {
                items: 4
            }
        }
    }), $(".tvcms-quickview-pagination-wrapper .tv-quickview-prev").click(function(e) {
        e.preventDefault(), $(".quickview-more-views-owlslider .owl-nav .owl-prev").trigger("click")
    }), $(".tvcms-quickview-pagination-wrapper .tv-quickview-next").click(function(e) {
        e.preventDefault(), $(".quickview-more-views-owlslider .owl-nav .owl-next").trigger("click")
    }))
}

function convertToSlug(e) {
    return e.toLowerCase().replace(/[^a-z0-9 -]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-")
}

function createQuickViewVariantsSwatch(e, t) {
    if (e.variants.length > 1) {
        for (var a = 0; a < e.variants.length; a++) {
            var o = '<option value="' + (d = e.variants[a]).id + '">' + d.title + "</option>";
            t.find("form.variants > select").append(o)
        }
        new Shopify.OptionSelectors("product-select-" + e.id, {
            product: e,
            onVariantSelected: selectCallbackQuickview
        });
        window.file_url.substring(0, window.file_url.lastIndexOf("?"));
        var i = window.asset_url.substring(0, window.asset_url.lastIndexOf("?")),
            n = "";
        for (a = 0; a < e.options.length; a++) {
            n += '<div class="swatch clearfix" data-option-index="' + a + '">', n += '<div class="header">' + e.options[a].name + "</div>";
            var r = !1;
            /Color|Colour/i.test(e.options[a].name) && (r = !0);
            for (var s = new Array, c = 0; c < e.variants.length; c++) {
                var d, l = (d = e.variants[c]).options[a],
                    p = this.convertToSlug(l),
                    u = "swatch-" + a + "-" + p;
                s.indexOf(l) < 0 && (n += '<div data-value="' + l + '" class="swatch-element ' + (r ? "color" : "") + p + (d.available ? " available " : " soldout ") + '">', n += '<input id="' + u + '" type="radio" name="option-' + a + '" value="' + l + '" ' + (0 == c ? " checked " : "") + (d.available ? "" : " disabled") + " />", n += r ? '<label for="' + u + '" style="background-color: ' + p + ';">&nbsp;<img class="crossed-out" src="' + i + '" alt="" /></label>' : '<label for="' + u + '">' + l + '<img alt="" class="crossed-out" src="' + i + '" /></label>', n += "</div>", d.available && $('.quick-view .swatch[data-option-index="' + a + '"] .' + p).removeClass("soldout").addClass("available").find(":radio").removeAttr("disabled"), s.push(l))
            }
            n += "</div>"
        }
        t.find("form.variants > select").after(n), t.find(".swatch :radio").change(function() {
            var e = $(this).closest(".swatch").attr("data-option-index"),
                t = $(this).val();
            $(this).closest("form").find(".single-option-selector").eq(e).val(t).trigger("change")
        }), e.available && (Shopify.optionsMap = {}, Shopify.linkOptionSelectors(e))
    } else {
        t.find("form.variants > select").remove();
        var m = '<input type="hidden" name="id" value="' + e.variants[0].id + '">';
        t.find("form.variants").append(m), window.show_multiple_currencies && window.shop_currency != jQuery("#currencies").val() && Currency.convertAll(window.shop_currency, jQuery("#currencies").val(), "span.money", "money_format")
    }
}

function updateDropdownCart() {
    Shopify.getCart(function(e) {
        doUpdateDropdownCart(e)
    })
}

function doUpdateDropdownCart(e) {
    if ($("#jscartCount").text(e.item_count), $(".jstvadd-to-cart-product-total .jstv-product-price").html(Shopify.formatMoney(e.total_price, window.money_format)), $("#jsslidedown-cart .jstvadd-to-cart-product-list").html(""), e.item_count > 0) {
        for (var t = 0; t < e.items.length; t++) {
            var a = '<li class="tvadd-to-cart-product item" id="cart-item-{ID}"><div class="tvcart-image-wrap"><a href="{URL}" title="{TITLE}" class="tvcmsproduct-cart-image"><img src="{IMAGE}" alt="{TITLE}"></a></div><div class="tvproduct-info-box"><a class="tvcart-dropdawn-product-title" href="{URL}">{TITLE}</a><span class="tvcart-product-quantity">{QUANTITY} X<span class="tvproduct-amount-price">{PRICE}</span></span><a href="javascript:void(0)" title="Remove This Item" class="remove jsbtn-remove"><i class="fa fa-trash-o" aria-hidden="true"></i></a></div></li>';
            a = (a = (a = (a = (a = (a = a.replace(/\{ID\}/g, e.items[t].id)).replace(/\{URL\}/g, e.items[t].url)).replace(/\{TITLE\}/g, e.items[t].title)).replace(/\{QUANTITY\}/g, e.items[t].quantity)).replace(/\{IMAGE\}/g, Shopify.resizeImage(e.items[t].image, "small"))).replace(/\{PRICE\}/g, Shopify.formatMoney(e.items[t].price, window.money_format)), $("#jsslidedown-cart .jstvadd-to-cart-product-list").append(a)
        }
        $("#jsslidedown-cart .jsbtn-remove").click(function(e) {
            e.preventDefault();
            var t = $(this).parents(".item").attr("id");
            t = t.match(/\d+/g), Shopify.removeItem(t, function(e) {
                doUpdateDropdownCart(e)
            })
        }), checkNeedToConvertCurrency() && (Currency.convertAll(window.shop_currency, jQuery("#currencies").val(), "#jsslidedown-cart span.money", "money_format"), Currency.convertAll(window.shop_currency, jQuery("#currencies").val(), "#minicart_total span.money", "money_format"))
    }
}

function checkNeedToConvertCurrency() {
    return window.show_multiple_currencies && Currency.currentCurrency != shopCurrency
}

function doAjaxAddToCart(e, t, a, o, i) {
    $.ajax({
        type: "post",
        url: "/cart/add.js",
        data: "quantity=" + t + "&id=" + e,
        dataType: "json",
        beforeSend: function() {
            showLoading()
        },
        success: function(e) {
            hideLoading(), showModal(".jsajax-success-modal"), $(".jsajax-success-modal").find(".jsajax-product-image").attr("src", a), $(".jsajax-success-modal").find(".jsadded-to-wishlist").hide(), $(".jsajax-success-modal").find(".jsajax-product-title").html(o), $(".jsajax-success-modal").find(".jsajax_price").text(i), updateDropdownCart()
        },
        error: function(e, t) {
            hideLoading(), $(".jsajax-error-message").text($.parseJSON(e.responseText).description), showModal(".jsajax-error-modal")
        }
    })
}
$(document).on("click", ".jsadd-in-wishlist-js", function(e) {
    jQuery.cookie = function(e, t, a) {
        if (void 0 === t) {
            var o = null;
            if (document.cookie && "" != document.cookie)
                for (var i = document.cookie.split(";"), n = 0; n < i.length; n++) {
                    var r = jQuery.trim(i[n]);
                    if (r.substring(0, e.length + 1) == e + "=") {
                        o = decodeURIComponent(r.substring(e.length + 1));
                        break
                    }
                }
            return o
        }
        a = a || {}, null === t && (t = "", a.expires = -1);
        var s, c = "";
        a.expires && ("number" == typeof a.expires || a.expires.toUTCString) && ("number" == typeof a.expires ? (s = new Date).setTime(s.getTime() + 24 * a.expires * 60 * 60 * 1e3) : s = a.expires, c = "; expires=" + s.toUTCString());
        var d = a.path ? "; path=" + a.path : "",
            l = a.domain ? "; domain=" + a.domain : "",
            p = a.secure ? "; secure" : "";
        document.cookie = [e, "=", encodeURIComponent(t), c, d, l, p].join("")
    }, e.preventDefault();
    var t = $(this).attr("href");
    if (null == $.cookie(cookieName)) var a = t;
    else if (-1 == $.cookie(cookieName).indexOf(t)) a = $.cookie(cookieName) + "__" + t;
    $.cookie(cookieName, a, {
        expires: 14,
        path: "/"
    }), $(".jsloadding-wishbutton-" + t).show(), $(".jsdefault-wishbutton-" + t).remove(), setTimeout(function() {
        $(".jsloadding-wishbutton-" + t).remove(), $(".jsadded-wishbutton-" + t).show()
    }, 2e3), $(this).unbind()
}), $(document).on("click", ".jsbtn-remove", function(t) {
    t.preventDefault();
    var a = $(this).parent();
    a.parents(".jsgrid-item");
    $.ajax({
        type: "POST",
        url: "/contact",
        data: a.serialize(),
        beforeSend: function() {
            showLoading()
        },
        success: function(e) {
            hideLoading();
            var t = $("#product-featured-image").attr("src"),
                a = $(".jsproduct-single__title").text(),
                o = $(".jsproduct-single__price .jsgrid-link__org_price span.money").text();
            $(".jsajax-success-modal").find(".jsadded-to-wishlist").show(), $(".jsajax-success-modal").find(".jsajax-product-image").attr("src", t), $(".jsajax-success-modal").find(".jsajax-product-title").text(a), $(".jsajax-success-modal").find(".jsajax_price").text(o), showModal(".jsajax-success-modal")
        },
        error: function(t, a) {
            hideLoading(), $(".jstvloading-modal").hide(), $(".jsajax-error-message").text(e.parseJSON(t.responseText).description), showModal(".jsajax-error-modal")
        }
    })
}), $(document).on("click", ".jsquick-view-text", function() {
    var e = $(this).attr("id");
    return $("body").addClass("modal-open"), Shopify.getProduct(e, function(e) {
        var t = $("#jstv-quick-view-modal").clone(),
            a = $(".package").html(t),
            o = $(a),
            i = e.description.replace(/(<([^>]+)>)/gi, "");
        if (i = i.split(" ").splice(0, 40).join(" ") + "...", o.find(".jstv-quick-view-product-title a h4").text(e.title), o.find(".jstv-quick-view-product-title a").attr("href", e.url), o.find(".jsproduct-inventory span").length > 0) {
            var n = e.variants[0],
                s = o.find(".jsproduct-inventory span");
            n.available ? null != n.inventory_management ? (s.text(window.in_stock), $(s).addClass("tvcmsinstock")) : s.text(window.many_in_stock) : ($(s).addClass("tvcmsoutstock"), s.text(window.out_of_stock))
        }
        "" != e.type ? o.find(".jstvdetail-box .jstvproducttype").text(e.type) : o.find(".jstvdetail-box .tvquick-type").hide(), "" != e.vendor && o.find(".jstvdetail-box .jstvproductvendor").text(e.vendor), "" != i && o.find(".jstv-quick-view-product-description p").text(i), o.find("#jsQProductPrice").html(Shopify.formatMoney(e.price, window.money_format)), o.find(".jsproduct-item").attr("id", "product-" + e.id), o.find(".variants").attr("id", "product-actions-" + e.id), o.find(".variants select").attr("id", "product-select-" + e.id), e.compare_at_price > e.price ? (o.find(".jscompare-price").html(Shopify.formatMoney(e.compare_at_price_max, window.money_format)).show(), o.find(".jstvcmsquickview-Price-amount").addClass("on-sale")) : (o.find(".jscompare-price").html(""), o.find(".jstvcmsquickview-Price-amount").removeClass("on-sale")), e.available ? (o.find(".product_price span").html(Shopify.formatMoney(e.price, window.money_format)), o.find(".total-price span").html(Shopify.formatMoney(e.price, window.money_format)), createQuickViewVariantsSwatch(e, o)) : (o.find("select, input, .product_price, .total-price, .dec, .inc, .variants label").remove(), o.find(".add-to-cart-btn").text("Unavailable").addClass("disabled").attr("disabled", "disabled")), e.available ? (o.find(".jsproduct_price span").html(Shopify.formatMoney(e.price, window.money_format)), o.find(".jstotal-price span").html(Shopify.formatMoney(e.price, window.money_format)), createQuickViewVariants(e, o)) : (o.find("select, input, .jstotal-price, .dec, .inc, .variants label").remove(), o.find(".jsadd-to-cart-btn").text("Unavailable").addClass("disabled").attr("disabled", "disabled")), o.find(".button").on("click", function() {
            var e = o.find(".quantity").val();
            r = 1, "+" == $(this).text() ? r = parseInt(e) + 1 : e > 1 && (r = parseInt(e) - 1), o.find(".quantity").val(r), o.find(".jstotal-price").length > 0 && updatePricingQuickview()
        }), loadQuickViewSlider(e, o), initQuickviewAddToCart(), $(".package .jsquick-view .jstotal-price").length > 0 && $(".package .jsquick-view input[name=quantity]").on("change", updatePricingQuickview), $(".package #jstv-quick-view-modal").addClass("open"), $(".package #jstv-quick-view-modal").fadeIn(500)
    }), !1
}), $(document).on("click", ".jsbtn-remove", function(e) {
    e.preventDefault();
    var t = $(this).parents(".item").attr("id");
    t = t.match(/\d+/g), Shopify.removeItem(t, function(e) {
        doUpdateDropdownCart(e)
    })
}), $(document).on("mouseenter", "#jsslidedown-cart", function() {
    $("#jsslidedown-cart .jstvhas-items, #jsslidedown-cart .jstvcart-no-items").removeClass("active"), $("#jsslidedown-cart .jstvadd-to-cart-product-list").children().length > 0 ? $("#jsslidedown-cart .jstvhas-items").addClass("active") : $("#jsslidedown-cart .jstvcart-no-items").addClass("active")
}), $(document).on("mouseleave", "#jsslidedown-cart", function() {
    $("#jsslidedown-cart .jstvhas-items, #jsslidedown-cart .jstvcart-no-items").removeClass("active")
}), $(document).on("click", ".jsadd-cart-btn", function(e) {
    if (e.preventDefault(), "disabled" != $(this).attr("disabled")) {
        var t = $(this).parents(".jsitem-row"),
            a = $(t).attr("id");
        a = a.match(/\d+/g);
        var o = $("#jscart-form-" + a + " select[name=id]").val();
        o || (o = $("#jscart-form-" + a + " input[name=id]").val());
        var i = $("#jscart-form-" + a + " select[name=quantity]").val();
        i || (i = 1), doAjaxAddToCart(o, i, $(t).find(".featured-image").attr("src"), $(t).find(".jsgrid-link__title").text(), $(t).find(".jsproduct-price-and-shipping .price").text())
    }
    return !1
}), jQuery.cookie = function(e, t, a) {
    if (void 0 === t) {
        var o = null;
        if (document.cookie && "" != document.cookie)
            for (var i = document.cookie.split(";"), n = 0; n < i.length; n++) {
                var r = jQuery.trim(i[n]);
                if (r.substring(0, e.length + 1) == e + "=") {
                    o = decodeURIComponent(r.substring(e.length + 1));
                    break
                }
            }
        return o
    }
    a = a || {}, null === t && (t = "", a.expires = -1);
    var s, c = "";
    a.expires && ("number" == typeof a.expires || a.expires.toUTCString) && ("number" == typeof a.expires ? (s = new Date).setTime(s.getTime() + 24 * a.expires * 60 * 60 * 1e3) : s = a.expires, c = "; expires=" + s.toUTCString());
    var d = a.path ? "; path=" + a.path : "",
        l = a.domain ? "; domain=" + a.domain : "",
        p = a.secure ? "; secure" : "";
    document.cookie = [e, "=", encodeURIComponent(t), c, d, l, p].join("")
};
var cookilast = "themecurrency",
    cvalue = Currency.currentCurrency;

function convert_currency(e) {
    if ("undefined" == Currency.currentCurrency) var t = Currency.currentCurrency;
    else t = jQuery.cookie("themecurrency");
    var a = shopCurrency;
    isNaN(e) && (e = 0);
    var o = 0,
        i = Currency.moneyFormats.USD[Currency.format] || "",
        n = Currency.moneyFormats[t][Currency.format] || "";
    return o = -1 !== i.indexOf("amount_no_decimals") ? Currency.convert(100 * parseInt(e, 10), a, t) : "JOD" === a || "KWD" == a || "BHD" == a ? Currency.convert(parseInt(e, 10) / 10, a, t) : Currency.convert(parseInt(e, 10), a, t), Currency.formatMoney(o, n)
}

function singleproductthumbimages() {
    document.body.clientWidth < 992 ? ($("#desktop").addClass("hidden"), $("#mobile").removeClass("hidden")) : ($("#mobile").addClass("hidden"), $("#desktop").removeClass("hidden"))
}

function removeClassesOfView() {
    $("#products").removeClass("grid grid-2 list list-2 catalog")
}
jQuery.cookie(cookilast, cvalue, {
    expires: 1,
    path: "/"
}), $(document).on("click", ".jsproductall", function() {
    var e = $(this).parent().find(".jstvproduct-cart-quentity").val();
    r = 1, "+" == $(this).text() ? r = parseInt(e) + 1 : e > 1 && (r = parseInt(e) - 1), $(this).parent().find(".jstvproduct-cart-quentity").val(r)
}), singleproductthumbimages(), $(window).resize(function() {
    singleproductthumbimages()
}), $(document).on("click", ".tvcmsproduct-grid-list .tvproduct-grid", function() {
    removeClassesOfView(), $("#products").addClass("grid")
}), $(document).on("click", ".tvcmsproduct-grid-list .tvproduct-grid-2", function() {
    removeClassesOfView(), $("#products").addClass("grid-2")
}), $(document).on("click", ".tvcmsproduct-grid-list .tvproduct-list", function() {
    removeClassesOfView(), $("#products").addClass("list")
}), $(document).on("click", ".tvcmsproduct-grid-list .tvproduct-list-2", function() {
    removeClassesOfView(), $("#products").addClass("list-2")
}), $(document).on("click", ".tvcmsproduct-grid-list .tvproduct-catalog", function() {
    removeClassesOfView(), $("#products").addClass("catalog")
});
var result = setInterval(function() {
        $(".tvproduct-timer").each(function() {
            var e = $(this).attr("data-end-time"),
                t = new Date(e.replace(/ /g, "T") + "Z") - (new Date).getTime(),
                a = Math.floor(t / 864e5),
                o = Math.floor(t % 864e5 / 36e5),
                i = Math.floor(t % 36e5 / 6e4),
                n = Math.floor(t % 6e4 / 1e3),
                r = a + "" + o + i + n;
            $(this).find(".tvproduct-timer-box .days").html(a), $(this).find(".tvproduct-timer-box .hours").html(o), $(this).find(".tvproduct-timer-box .minutes").html(i), $(this).find(".tvproduct-timer-box .seconds").html(n), $(this).find(".complated").hide(), t < 0 && (clearInterval(x), r = "complate", $(this).find(".tvproduct-timer-wrapper").hide(), $(this).find(".tvproduct-timer-complated").show(r))
        })
    }, 1e3),
    status_sticky = $("#stickyvalue").val();
if ("true" == status_sticky) {
    function menuStickyJs() {
        if ("1" == $("body").attr("data-menu-sticky")) {
            var e = $(document).scrollTop();
            document.body.clientWidth > 991 && (e > 450 ? ($(".desktop-megamenu").addClass("sticky"), $(".tvmain-content-wrapper").css("margin-top", $(".desktop-megamenu").height() + "px")) : ($(".desktop-megamenu").removeClass("sticky"), $(".tvmain-content-wrapper").css("margin-top", "0px")))
        }
    }

    function bottomTotop() {
        $(document).scrollTop() > 450 ? $(".tvbottom-to-top").fadeIn("slow") : $(".tvbottom-to-top").fadeOut("slow")
    }
    menuStickyJs(), $(document).on("scroll", function() {
        var e = !0;
        if (null != storage.get("menu-sticky")) e = storage.get("menu-sticky");
        1 == e ? menuStickyJs() : $(".desktop-megamenu").removeClass("sticky"), bottomTotop()
    })
}
$(document).on("click", "#column-left .tvleft-column-close-btn, #column-right .tvright-column-close-btn", function() {
    $(this).parent().parent().hasClass("open") && ($(".tv-left-right-panel-hide").removeClass("open"), $(".modal-backdrop.fade.in").remove())
}), $(document).on("keyup", function(e) {
    "Escape" === e.key && ($("#jsmodal-compare").fadeOut(500), $("body").removeClass("modal-open"), $(".jstvsearch-main-box").removeClass("open"), $(".package #jstv-quick-view-modal").fadeOut(500), $(".jsajax-success-modal").fadeOut(500), $("#column-left .tvleft-column-close-btn, #column-right .tvright-column-close-btn").parent().parent().hasClass("open") && ($(".tv-left-right-panel-hide").removeClass("open"), $(".modal-backdrop.fade.in").remove()))
}), $(document).on("click", ".tvcms-left-column-wrapper .tv-left-pannal-btn-wrapper", function(e) {
    e.preventDefault(), $("#column-left").hasClass("open") ? ($("#column-left").removeClass("open"), $(".modal-backdrop.fade.in").remove()) : ($("#column-left").addClass("open"), $("body").append('<div class="modal-backdrop fade in"></div>'), e.stopPropagation())
}), $(document).on("click", ".tvcms-right-column-wrapper .tv-right-pannal-btn-wrapper", function(e) {
    e.preventDefault(), $("#column-right").hasClass("open") ? ($("#column-right").removeClass("open"), $(".modal-backdrop.fade.in").remove()) : ($("#column-right").addClass("open"), $("body").append('<div class="modal-backdrop fade in"></div>'), e.stopPropagation())
}), $(document).on("click", ".modal-backdrop.fade.in", function() {
    $("#column-left.tv-left-right-panel-hide, #column-right.tv-left-right-panel-hide").hasClass("open") && ($("#column-left.tv-left-right-panel-hide, #column-right.tv-left-right-panel-hide").removeClass("open"), $(".modal-backdrop.fade.in").remove())
});
var checkurl = decodeURIComponent(window.location.href);
if (checkurl.indexOf("/collections/") > 1) {
    function escapeRegExp(e) {
        return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function replaceAll(e, t, a) {
        return e.replace(new RegExp(escapeRegExp(t), "g"), a)
    }
    $(document).on("change", ".jsfilter", function() {
        var e = $(this).val(),
            t = decodeURIComponent(window.location.href),
            a = t.indexOf("="),
            o = t.substring(a + 1);
        if (a > 1)
            if (t.indexOf("?sort_by") > 1) var i = e + "&sort_by=" + (n = o.split("?sort_by"))[0];
            else {
                o = t.substring(a + 1);
                if (t.indexOf("&sort_by=") > 1) {
                    var n;
                    i = (n = o.split("&"))[0] + "+" + e + "&" + n[1]
                } else i = o + "+" + e
            } else i = e;
        if (r = "?constraint=" + i, 1 == $(this).prop("checked")) document.location.href = r;
        else {
            if ((r = replaceAll(r, e, "")).indexOf("++") > 1) var r = r.replace("++", "+");
            if (r.indexOf("=+") > 1) r = r.replace("=+", "=");
            var s = r[r.length - 1];
            if ("=" == s) r = r.slice(0, -1);
            if ("+" == s) r = r.slice(0, -1);
            if (r.indexOf("+&") > 1) r = r.replace("+&", "&");
            if (r.indexOf("=&") > 1) r = r.replace("constraint=&", "");
            document.location.href = r
        }
    }), $(document).ready(function() {
        var e = decodeURIComponent(window.location.href),
            t = e.indexOf("all?constraint="),
            a = e.indexOf("="),
            o = e.indexOf("&");
        if (o < 1 && (o = 1e3), t > 1) {
            var i = (n = e.substring(a + 1, o)).split("+");
            $.each(i, function(e, t) {
                $(":checkbox[value=" + t + "]").prop("checked", "true")
            })
        } else if (e.indexOf("/collections/all?constraint") > 1) {
            var n = e.substring(a + 1, o);
            $(":checkbox[value=" + n + "]").prop("checked", "true")
        }
    })
}

function showModal(e) {
    $(e).fadeIn(500);
    setTimeout(function() {
        $(e).fadeOut(500)
    }, 2e3)
}

function showLoading() {
    $(".jstvloading-modal").css("display", "block")
}

function hideLoading() {
    $(".jstvloading-modal").css("display", "none")
}

function mobilemenuaddclas() {
    document.body.clientWidth < 992 && $(document).on("click", ".tvmobile-dropdown", function() {
        $(this).parent(".tvmenu-dropdown").find(".site-nav-dropdown").toggleClass("show")
    })
}
$(document).on("click", ".tvsearch-btn", function() {
    $(".jstvsearch-btn-wrap").toggleClass("open")
}), $(window).load(function() {
    $(".tvcms-loading-overlay").fadeOut("slow")
}), $(document).on("click", ".tvmyaccount-dropdown", function() {
    $(".jstvsearch-btn-wrap").removeClass("open"), $(this).toggleClass("open")
}), $(document).on("click", ".tvmyaccount-dropdown-btn", function() {
    $(".jstvsearch-btn-wrap").removeClass("open"), $(".tvmyaccount-dropdown").toggleClass("open"), $(".jstvsearch-main-box").removeClass("open"), $(".desktop-megamenu").removeClass("open")
}), $(document).on("click", ".tv-moblie-menu-device-wrapper,.tv-mobile-close-menu a", function() {
    $(".desktop-megamenu").toggleClass("open")
}), $(document).on("click", ".jstvsearch-btn-wrap", function() {
    $(".jstvsearch-main-box").toggleClass("open"), $(".tvmyaccount-dropdown").removeClass("open"), $(".desktop-megamenu").removeClass("open")
}), $(document).on("click", ".jstvsearch-close-btn", function() {
    $(".jstvsearch-main-box").toggleClass("open")
}), $(document).on("click", ".jstvvertical-show-category", function() {
    $(".jstvvertical-hide-category").show()
}), $(document).on("click", ".jstvvertical-hide-category", function() {
    $(".jstvvertical-show-category").toggle()
}), $(document).on("click", ".jstvall-Categories-icon", function() {
    $(".jstvverticalmenu-dropdown").toggle("open")
}), $(document).on("click", ".jstvall-Categories-icon", function() {
    $(".jstvallcategories-wrapper").toggleClass("open")
}), $(document).on("click", "#jstv-compare-close", function() {
    $("#jsmodal-compare").fadeOut(500)
}), $(document).on("click", ".jstv-quickview-close", function() {
    $(".package #jstv-quick-view-modal").fadeOut(500), $("body").removeClass("modal-open")
}), $(document).on("click", ".jsclose-modal", function(e) {
    e.preventDefault(), $(".jsajax-success-modal").fadeOut(500)
}), $(document).on("click", ".tvmobile-menu-overlay", function() {
    $(".desktop-megamenu").removeClass("open")
}), mobilemenuaddclas();
var mobileViewSize = 991;

function changePositionLeftColumnMobileView() {
    document.body.clientWidth > mobileViewSize ? $("#column-left").insertBefore("#content-wrapper") : $("#column-left").insertAfter("#content-wrapper")
}
changePositionLeftColumnMobileView(), changePositionlogoMobileView(), $(window).resize(function() {
    changePositionLeftColumnMobileView(), changePositionlogoMobileView()
});
var changepositionViewSize = 767;

function changePositionlogoMobileView() {
    document.body.clientWidth > changepositionViewSize ? $(".tvcms-header-menu").insertBefore(".tvcmslogo-wrapper") : $(".tvcms-header-menu").insertAfter(".tvcmslogo-wrapper")
}
$(function() {
    "use strict";
    var e = {
        trigger: "hover",
        template: ['<div class="popover tvtooltip" role="tooltip">', '<div class="popover-arrow"></div>', '<h3 class="popover-title"></h3>', "</div>"].join(""),
        placement: "top",
        container: "body"
    };
    $('[data-toggle="tvtooltip"]').popover(e)
}), $(document).on("scroll", function() {
    var e = "true";
    if (null == typeof storage.get("menu-sticky") && 0 == storage.get("menu-sticky") && (e = "false"), "true" == $("body").attr("data-menu-sticky") && "true" == e) {
        var t = $(document).scrollTop();
        document.body.clientWidth > 991 && (t > 900 ? ($(".desktop-megamenu").addClass("sticky"), $("#MainContent").css("margin-top", $(".desktop-megamenu").height() + "px")) : ($(".desktop-megamenu").removeClass("sticky"), $("#MainContent").css("margin-top", "0px")))
    }
});