(() => {
    var V = Object.create;
    var N = Object.defineProperty;
    var _ = Object.getOwnPropertyDescriptor;
    var R = Object.getOwnPropertyNames;
    var T = Object.getPrototypeOf,
        j = Object.prototype.hasOwnProperty;
    var J = (t, e) => () => (e || t((e = {
        exports: {}
    }).exports, e), e.exports);
    var $ = (t, e, i, o) => {
        if (e && typeof e == "object" || typeof e == "function")
            for (let c of R(e)) !j.call(t, c) && c !== i && N(t, c, {
                get: () => e[c],
                enumerable: !(o = _(e, c)) || o.enumerable
            });
        return t
    };
    var P = (t, e, i) => (i = t != null ? V(T(t)) : {}, $(e || !t || !t.__esModule ? N(i, "default", {
        value: t,
        enumerable: !0
    }) : i, t));
    var O = (t, e, i) => new Promise((o, c) => {
        var a = s => {
                try {
                    r(i.next(s))
                } catch (d) {
                    c(d)
                }
            },
            m = s => {
                try {
                    r(i.throw(s))
                } catch (d) {
                    c(d)
                }
            },
            r = s => s.done ? o(s.value) : Promise.resolve(s.value).then(a, m);
        r((i = i.apply(t, e)).next())
    });
    var x = J((X, E) => {
        var k = {
                isSnippetTesting: () => !1,
                getPresentmentCurrency: function() {
                    return window.Shopify && window.Shopify.currency ? window.Shopify.currency : void 0
                },
                getHostName: function() {
                    return "https://upsell-app.logbase.io"
                },
                log: function(t, e) {},
                arrayUnique: function(t) {
                    let e = t.concat();
                    for (let i = 0; i < e.length; ++i)
                        for (let o = i + 1; o < e.length; ++o) e[i] === e[o] && e.splice(o--, 1);
                    return e
                }
            },
            v = E.exports = {
                getOfferHistory: function() {
                    let t = sessionStorage.getItem("lb-upsell-offer-history");
                    return t ? JSON.parse(t) : void 0
                },
                processSelleasyAIMetrics: function(t, e, i, o) {
                    if (t.length && i && i.offerMetricId) {
                        let c = {
                            storeId: o,
                            metrics: [{
                                id: i.offerMetricId,
                                data: t.map(a => ({
                                    recoProductId: a,
                                    viewsCount: e ? 1 : void 0,
                                    clicksCount: e ? void 0 : 1
                                }))
                            }]
                        };
                        v.apiRequest("/metrics", c, "https://stylist.logbase.io/api/metrics")
                    }
                },
                apiRequest: function(t, e, i = void 0) {
                    fetch(i || `${k.getHostName()}${t}`, {
                        method: "POST",
                        body: JSON.stringify(e),
                        headers: {
                            "Content-Type": "application/json"
                        }
                    })
                },
                getFormattedOfferClicks: function(t) {
                    let e = {};
                    return Object.keys(t).forEach(i => {
                        if (t[i].offerSettings || t[i].isShopifyRecosOffer) {
                            let o = t[i].isShopifyRecosOffer ? t[i].widgetSettings.id : t[i].offerSettings.id;
                            e[o] ? t[i].products && e[o].products && (e[o].products = k.arrayUnique(e[o].products.concat(t[i].products))) : e[o] = t[i]
                        }
                    }), e
                },
                isConversionValid: function(t, e) {
                    return e && `${t.variant.product.id}` == `${e.product_id}` ? (k.log("is 1+1 offer valid", t.quantity > e.quanatity), t.quantity > e.quantity) : !0
                },
                trackConversion: function(t, e, i) {
                    return O(this, null, function*() {
                        let o = t || {};
                        k.log("checkout:", o);
                        let c = yield e.getItem("lb-upsell-offer-clicked");
                        if (k.log("upsellOffersClicked:", c), c = c ? JSON.parse(c) : void 0, o && o.lineItems && o.lineItems.length && c && Object.keys(c) && Object.keys(c).length) {
                            let a = v.getFormattedOfferClicks(c),
                                m = [];
                            if (Object.keys(a).forEach(r => {
                                    if (a[r].products && a[r].products.length) {
                                        let s = [],
                                            d = [],
                                            n = a[r];
                                        n.addedVariants && n.addedVariants.length ? n.addedVariants.forEach(u => {
                                            let f = o.lineItems.find(l => `${l.variant.id}` == `${u.id}`);
                                            f && v.isConversionValid(f, a[r].leastPricedTriggerItem) && (f.line_price = f.variant.price.amount, d.push(f))
                                        }) : n.products.forEach(u => {
                                            let f = o.lineItems.find(l => `${l.variant.product.id}` == `${u}`);
                                            f && v.isConversionValid(f, a[r].leastPricedTriggerItem) && (f.line_price = f.variant.price.amount, s.push(f))
                                        }), (s.length || d.length) && m.push({
                                            id: n.isShopifyRecosOffer ? void 0 : n.offerSettings.id,
                                            metricId: n.isShopifyRecosOffer ? void 0 : n.offerSettings.metricId,
                                            widget: {
                                                id: n.widgetSettings.id,
                                                metricId: n.widgetSettings.metricId
                                            },
                                            details: {
                                                offeredProducts: n.products,
                                                converetedProducts: s,
                                                convertedVariants: d
                                            },
                                            isShopifyRecosOffer: n.isShopifyRecosOffer
                                        })
                                    }
                                }), m && m.length) {
                                let r = yield e.getItem("lb-upsell-account-settings");
                                r = r ? JSON.parse(r) : void 0;
                                let s = yield e.getItem("lb-upsell-offer-discount");
                                s = s ? JSON.parse(s) : void 0;
                                let d;
                                s && s.code && o.discountApplications && o.discountApplications.some(u => u.title === s.code) && (d = {
                                    code: s.code,
                                    priceRuleId: s.priceRuleId,
                                    discountCodeId: s.discountCodeId
                                }, yield e.removeItem("lb-upsell-offer-discount"));
                                let n = {
                                    eventType: "offers-converted",
                                    eventData: {
                                        account: r,
                                        offers: m,
                                        order: {
                                            id: Number(o.order.id)
                                        },
                                        dicountToDelete: d
                                    }
                                };
                                if (k.log("event:", n), v.apiRequest("/metrics", n), r && r.id && r.isSelleasyAIEnabled) {
                                    let u = m.filter(f => f.metricId && f.metricId.includes("stylist"));
                                    if (u && u.length) {
                                        let f = {
                                            storeId: r.id,
                                            metrics: u.map(l => ({
                                                id: l.metricId,
                                                data: l.details.converetedProducts.map(p => ({
                                                    recoProductId: p.product_id,
                                                    conversionCount: 1,
                                                    conversionValue: Number(p.line_price)
                                                }))
                                            })),
                                            info: {
                                                orderId: Number(o.order.id),
                                                orderAt: i
                                            }
                                        };
                                        v.apiRequest("/metrics", f, "https://stylist.logbase.io/api/metrics")
                                    }
                                }
                                yield e.removeItem("lb-upsell-offer-clicked"), yield e.removeItem("lbUpselPixel")
                            }
                        }
                    })
                },
                formatAndSetConversion: function(t, e, i, o) {
                    return O(this, null, function*() {
                        let c = {
                            offers: {
                                [`offer#${i}`]: {
                                    metricId: i,
                                    timestamp: Date.now(),
                                    variantIds: t.lineItems.map(a => a.variant.id)
                                }
                            },
                            shop: o
                        };
                        console.log("Event", c), v.trackV2Conversion(t, e, JSON.stringify(c), !1, !0)
                    })
                },
                trackV2Conversion: function(t, e, i, o = !1, c = !1) {
                    return O(this, null, function*() {
                        var s;
                        let a = t || {},
                            m = JSON.parse(i) || {},
                            r = m.offers;
                        if ((s = a == null ? void 0 : a.lineItems) != null && s.length && r && Object.keys(r).length) {
                            let d = [];
                            if (Object.keys(r).forEach(n => {
                                    var u, f;
                                    if ((f = (u = r[n]) == null ? void 0 : u.variantIds) != null && f.length) {
                                        let l = r[n],
                                            p = [];
                                        l.variantIds.forEach(b => {
                                            let g = a.lineItems.filter(h => `${h.variant.id}` == `${b}`),
                                                y = g[0];
                                            y && (y.line_price = g.reduce((h, I) => h + I.variant.price.amount * I.quantity, 0), p.push(y))
                                        }), p.length && d.push({
                                            metricId: l.metricId,
                                            recordType: l == null ? void 0 : l.recordType,
                                            details: {
                                                convertedVariants: p
                                            }
                                        })
                                    }
                                }), d.length) {
                                let n = {
                                    type: "offer-converted",
                                    offers: d,
                                    order: {
                                        id: Number(a.order.id)
                                    },
                                    shop: m.shop,
                                    presentmentCurrency: m.presentmentCurrency
                                };
                                v.apiRequest("/v2/metrics", n)
                            }
                            if (yield e == null ? void 0 : e.removeItem("lb-offer-clicked"), yield e == null ? void 0 : e.removeItem("lbUpselPixel"), o) {
                                let n = yield e.getItem("extensionStorage"), u = n ? JSON.parse(n) : {};
                                u[o] && (delete u[o], yield e == null ? void 0 : e.setItem("extensionStorage", JSON.stringify(u)))
                            }
                        }
                    })
                }
            }
    });
    var C = "WebPixel::Render";
    var S = t => shopify.extend(C, t);
    var w = P(x());
    S(t => {
        t.analytics.subscribe("page_viewed", e => {
            t.browser.localStorage.setItem("lbUpselPixel", "true")
        }), t.analytics.subscribe("checkout_completed", e => {
            var o, c, a, m;
            console.log("Checkout completed"), t.browser.localStorage.getItem("lb-upsell-offer-clicked").then(r => {
                r && w.default.trackConversion(e.data.checkout, t.browser.localStorage, e.timestamp)
            }).catch(r => {
                console.log("Error while getting localstorage", r)
            });
            let i = (m = (a = (c = (o = e == null ? void 0 : e.data) == null ? void 0 : o.checkout) == null ? void 0 : c.attributes) == null ? void 0 : a.find(r => r.key === "_lb-conversion-id")) == null ? void 0 : m.value;
            i && w.default.formatAndSetConversion(e.data.checkout, t.browser.localStorage, i, t.init.data.shop.myshopifyDomain), t.browser.localStorage.getItem("lb-offer-clicked").then(r => {
                var s, d;
                if (r) w.default.trackV2Conversion(e.data.checkout, t.browser.localStorage, r);
                else {
                    let n = {},
                        u = ((d = (s = e == null ? void 0 : e.data) == null ? void 0 : s.checkout) == null ? void 0 : d.lineItems) || [];
                    if ((u.reduce((l, p) => {
                            var g, y;
                            let b = (y = (g = p.properties || []) == null ? void 0 : g.find(h => (h == null ? void 0 : h.key) === "_lb-product")) == null ? void 0 : y.value;
                            return b && !l.includes(b) && l.push(b), l
                        }, []) || []).forEach(l => {
                            var b;
                            let p = {
                                recordType: l.split("#").slice(1).join("#"),
                                timestamp: Date.now(),
                                variantIds: (b = u.filter(g => {
                                    var y, h;
                                    return ((h = (y = g.properties) == null ? void 0 : y.find(I => (I == null ? void 0 : I.key) === "_lb-product")) == null ? void 0 : h.value) === l
                                })) == null ? void 0 : b.map(g => g.variant.id)
                            };
                            n[p.recordType] = p
                        }), console.log("Conversion tracked."), Object.keys(n).length) {
                        let l = {
                            offers: n,
                            shop: t.init.data.shop.myshopifyDomain
                        };
                        w.default.trackV2Conversion(e.data.checkout, t.browser.localStorage, JSON.stringify(l), !1)
                    }
                }
            }).catch(r => {
                console.log("Error while getting localstorage", r)
            }), t.browser.localStorage.getItem("extensionStorage").then(r => {
                if (r) {
                    let s = JSON.parse(r);
                    if (s) {
                        let d = Object.entries(s).find(([n]) => n.includes("lb-offer-clicked"));
                        d && w.default.trackV2Conversion(e.data.checkout, t.browser.localStorage, JSON.stringify(d[1]), d[0])
                    }
                }
            }).catch(r => {
                console.log("Error while getting localstorage", r)
            })
        })
    });
})();