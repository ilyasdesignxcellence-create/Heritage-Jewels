(() => {
    var j = Object.create;
    var $ = Object.defineProperty,
        M = Object.defineProperties,
        L = Object.getOwnPropertyDescriptor,
        tt = Object.getOwnPropertyDescriptors,
        et = Object.getOwnPropertyNames,
        V = Object.getOwnPropertySymbols,
        at = Object.getPrototypeOf,
        B = Object.prototype.hasOwnProperty,
        it = Object.prototype.propertyIsEnumerable;
    var Y = (a, t, r) => t in a ? $(a, t, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: r
        }) : a[t] = r,
        C = (a, t) => {
            for (var r in t || (t = {})) B.call(t, r) && Y(a, r, t[r]);
            if (V)
                for (var r of V(t)) it.call(t, r) && Y(a, r, t[r]);
            return a
        },
        R = (a, t) => M(a, tt(t));
    var b = (a, t) => () => (a && (t = a(a = 0)), t);
    var ot = (a, t) => () => (t || a((t = {
        exports: {}
    }).exports, t), t.exports);
    var nt = (a, t, r, _) => {
        if (t && typeof t == "object" || typeof t == "function")
            for (let u of et(t)) !B.call(a, u) && u !== r && $(a, u, {
                get: () => t[u],
                enumerable: !(_ = L(t, u)) || _.enumerable
            });
        return a
    };
    var st = (a, t, r) => (r = a != null ? j(at(a)) : {}, nt(t || !a || !a.__esModule ? $(r, "default", {
        value: a,
        enumerable: !0
    }) : r, a));
    var I = (a, t, r) => new Promise((_, u) => {
        var O = l => {
                try {
                    e(r.next(l))
                } catch (y) {
                    u(y)
                }
            },
            D = l => {
                try {
                    e(r.throw(l))
                } catch (y) {
                    u(y)
                }
            },
            e = l => l.done ? _(l.value) : Promise.resolve(l.value).then(O, D);
        e((r = r.apply(a, t)).next())
    });
    var F, G = b(() => {
        F = "WebPixel::Render"
    });
    var P, H = b(() => {
        G();
        P = a => shopify.extend(F, a)
    });
    var K = b(() => {
        H()
    });
    var Q = b(() => {
        K()
    });
    var Z = ot(k => {
        Q();
        var X = "https://analytics.reelup.io";
        P(({
            analytics: a,
            browser: t,
            configuration: r,
            init: _
        }) => {
            a.subscribe("all_events", e => I(null, null, function*() {
                var n, g;
                let l = (e == null ? void 0 : e.name) || (e == null ? void 0 : e.eventName),
                    y = (e == null ? void 0 : e.payload) || ((n = e == null ? void 0 : e.customData) == null ? void 0 : n.payload) || ((g = e == null ? void 0 : e.data) == null ? void 0 : g.payload) || (e == null ? void 0 : e.data) || {};
                l === "reelup_custom_event" && D(y)
            }));

            function u() {
                var e;
                return ((e = crypto.randomUUID) == null ? void 0 : e.call(crypto)) || Math.random().toString(36).substring(2) + Date.now()
            }

            function O() {
                return _.context.window.innerWidth <= 767 ? "1" : "2"
            }

            function D(e) {
                let l = JSON.stringify(e),
                    y = `${X}/send`;
                fetch(y, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: l,
                    keepalive: !0
                }).catch(n => console.log("error in sendToReelUp", n))
            }
            a.subscribe("page_viewed", e => I(null, null, function*() {
                t.sessionStorage.setItem("RL_WP", "true"), (yield t.sessionStorage.getItem("reelUp_checkout_track")) !== "true" && setTimeout(() => I(null, null, function*() {
                    if ((yield t.sessionStorage.getItem("reelUp_send_web_pixel_analytics")) !== "true" || (yield t.sessionStorage.getItem("reelUp_web_pixel_sent")) === "true") return;
                    let g = yield t.localStorage.getItem("reelUp_uuid"), w = yield t.sessionStorage.getItem("reelUp_ssid");
                    g || (g = u(), yield t.localStorage.setItem("reelUp_uuid", g)), w || (w = u(), yield t.sessionStorage.setItem("reelUp_ssid", w));
                    let s = {
                        uuid: g,
                        ssid: w,
                        shop: _.data.shop.myshopifyDomain,
                        device_type: O(),
                        t: new Date().toISOString()
                    };
                    D(s), yield t.sessionStorage.setItem("reelUp_web_pixel_sent", "true")
                }), 1e3)
            })), a.subscribe("product_added_to_cart", e => I(null, null, function*() {
                var T, N, f;
                if ((yield t.sessionStorage.getItem("reelUp_checkout_track")) === "true") return;
                let y = yield t.sessionStorage.getItem("reelUp_meta_pixel"), n = JSON.parse(y) || {}, g = (n == null ? void 0 : n.enabledEvents) || [];
                if ((yield t.sessionStorage.getItem("reelUp_send_web_pixel_analytics")) !== "true") return;
                let s = e.data.cartLine,
                    E = e.clientId,
                    J = "reelup_atc_assisted",
                    S = {},
                    d = yield t.localStorage.getItem("products_interacted"), q = yield t.localStorage.getItem("reelUp_video_interacted");
                if (d) {
                    let o = JSON.parse(d).find(i => i.product_id == s.merchandise.product.id);
                    o && (J = "reelup_atc_direct", S = R(C({}, o), {
                        client_id: E
                    }))
                }
                if (Object.keys(S).length === 0 && q) {
                    let m = JSON.parse(q);
                    S = R(C({}, m), {
                        product_id: (N = (T = s == null ? void 0 : s.merchandise) == null ? void 0 : T.product) == null ? void 0 : N.id,
                        variant_id: (f = s == null ? void 0 : s.merchandise) == null ? void 0 : f.id,
                        client_id: E
                    })
                }
                if (Object.keys(S).length > 0 && (fetch(`${X}/send`, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(S),
                        keepalive: !0
                    }).then(m => I(null, null, function*() {
                        if (m.ok && d) {
                            let o = JSON.parse(d).map(i => i.product_id == s.merchandise.product.id ? R(C({}, i), {
                                sale_type: "1",
                                event: "add_to_cart_reelup"
                            }) : i);
                            yield t.localStorage.setItem("products_interacted", JSON.stringify(o))
                        }
                    })).catch(m => console.log("error in product_added_to_cart", m)), n && n.isEnabled && n.pixelId !== "" && (g.includes("reelup_atc_direct") || g.includes("reelup_atc_assisted")))) {
                    let m = n == null ? void 0 : n.pixelId;
                    m && m.split(",").map(o => o.trim()).filter(o => o !== "").forEach(o => {
                        var v, A, W, U, x;
                        let i = (A = (v = s == null ? void 0 : s.cost) == null ? void 0 : v.totalAmount) == null ? void 0 : A.amount,
                            c = [{
                                id: (W = s == null ? void 0 : s.merchandise) == null ? void 0 : W.id,
                                quantity: s == null ? void 0 : s.quantity,
                                item_price: i
                            }],
                            p = {
                                shop: _.data.shop.myshopifyDomain,
                                pixel_id: o,
                                event: J,
                                payload: {
                                    contents: c,
                                    content_type: "product",
                                    value: i,
                                    currency: (x = (U = s == null ? void 0 : s.cost) == null ? void 0 : U.totalAmount) == null ? void 0 : x.currencyCode,
                                    page: _.context.window.location.pathname
                                }
                            };
                        fetch("https://app.reelup.io/api/facebook/pixel", {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json"
                            },
                            body: JSON.stringify(p),
                            keepalive: !0
                        }).catch(h => console.log("error in facebook pixel", h))
                    })
                }
            })), a.subscribe("checkout_started", e => I(null, null, function*() {
                var m;
                if ((yield t.sessionStorage.getItem("reelUp_checkout_track")) === "true") return;
                let y = yield t.sessionStorage.getItem("reelUp_meta_pixel"), n = JSON.parse(y) || {}, g = (n == null ? void 0 : n.enabledEvents) || [];
                if ((yield t.sessionStorage.getItem("reelUp_send_web_pixel_analytics")) !== "true") return;
                let s = yield t.localStorage.getItem("reelUp_uuid"), E = yield t.sessionStorage.getItem("reelUp_ssid"), J = _.data.shop.myshopifyDomain, S = O(), d = (m = e == null ? void 0 : e.data) == null ? void 0 : m.checkout, q = d == null ? void 0 : d.token, T = yield t.localStorage.getItem("products_interacted"), N = yield t.localStorage.getItem("reelUp_video_interacted"), f = [];
                if (T) {
                    let o = JSON.parse(T);
                    f = d.lineItems.map(i => {
                        let c = o.find(p => p.product_id == i.variant.product.id);
                        if (c) return {
                            product_id: i.variant.product.id,
                            variant_id: i.variant.id,
                            sale_type: c != null && c.atc_from_reelup ? 2 : 1,
                            wtype: String(c == null ? void 0 : c.wtype),
                            vid: String(c == null ? void 0 : c.vid),
                            wid: String(c == null ? void 0 : c.wid),
                            page: String(c == null ? void 0 : c.page),
                            price: i.variant.price.amount,
                            quantity: i.quantity
                        }; {
                            let p = JSON.parse(N);
                            return {
                                variant_id: i.variant.id,
                                product_id: i.variant.product.id,
                                sale_type: p == null ? void 0 : p.sale_type,
                                wtype: String(p == null ? void 0 : p.wtype),
                                vid: String(p == null ? void 0 : p.vid),
                                wid: String(p == null ? void 0 : p.wid),
                                page: String(p == null ? void 0 : p.page),
                                price: i.variant.price.amount,
                                quantity: i.quantity
                            }
                        }
                    })
                } else if (N) {
                    let o = JSON.parse(N);
                    f = d.lineItems.map(i => ({
                        product_id: i.variant.product.id,
                        variant_id: i.variant.id,
                        sale_type: 3,
                        price: i.variant.price.amount,
                        quantity: i.quantity,
                        wtype: String(o == null ? void 0 : o.wtype),
                        vid: String(o == null ? void 0 : o.vid),
                        wid: String(o == null ? void 0 : o.wid),
                        page: String(o == null ? void 0 : o.page)
                    }))
                }
                if (f.length > 0) {
                    let o = {
                        uuid: s || u(),
                        ssid: E || u(),
                        shop: J,
                        device_type: S,
                        t: new Date().toISOString(),
                        event: "checkout_started_reelup",
                        checkout_token: q,
                        vid_cart_items: f
                    };
                    if (fetch(`${X}/send`, {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json"
                            },
                            body: JSON.stringify(o),
                            keepalive: !0
                        }).catch(i => console.log("error in checkout_started", i)), n && n.isEnabled && n.pixelId !== "" && g.includes("reelup_checkout_initiated")) {
                        let i = n == null ? void 0 : n.pixelId;
                        i && i.split(",").map(c => c.trim()).filter(c => c !== "").forEach(c => {
                            var U, x;
                            let p = d.lineItems.map(h => ({
                                    id: h.variant.id,
                                    quantity: h.quantity,
                                    item_price: h.variant.price.amount
                                })),
                                z = (U = d == null ? void 0 : d.totalPrice) == null ? void 0 : U.amount,
                                v = ((x = d == null ? void 0 : d.totalPrice) == null ? void 0 : x.currencyCode) || "INR",
                                A = {
                                    shop: _.data.shop.myshopifyDomain,
                                    pixel_id: c,
                                    event: "reelup_checkout_initiated",
                                    payload: {
                                        contents: p,
                                        content_type: "product",
                                        value: z,
                                        currency: v,
                                        page: _.context.window.location.pathname
                                    }
                                };
                            fetch("https://app.reelup.io/api/facebook/pixel", {
                                method: "POST",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify(A),
                                keepalive: !0
                            }).catch(h => console.log("error in facebook pixel", h))
                        })
                    }
                }
            }))
        })
    });
    var ft = st(Z());
})();