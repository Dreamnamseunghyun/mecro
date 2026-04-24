(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [233], {
        8368: function(e, t, n) {
            (window.__NEXT_P = window.__NEXT_P || []).push(["/sports/promotion/[seq]", function() {
                return n(2751)
            }])
        },
        459: function(e, t, n) {
            "use strict";
            n.d(t, {
                Z: function() {
                    return d
                }
            });
            var r = n(6042),
                a = n(9396),
                o = n(9534),
                i = n(5893),
                s = n(7294),
                u = n(5675),
                c = n.n(u),
                l = n(9458),
                p = n(9728),
                d = function(e) {
                    var t = e.alt,
                        n = e.src,
                        u = e.defImgRatio,
                        d = (0, o.Z)(e, ["alt", "src", "defImgRatio"]),
                        f = (0, l.Z)("imgDomain"),
                        m = function(e) {
                            var t = (0, s.useState)(""),
                                n = t[0],
                                r = t[1];
                            return (0, s.useEffect)((function() {
                                e && r(e)
                            }), [e]), {
                                imgSrc: n,
                                errorImage: (0, s.useCallback)((function(e) {
                                    return function() {
                                        var t = (0, p.eC)(e);
                                        t && r(t)
                                    }
                                }), [])
                            }
                        }(n),
                        b = m.imgSrc,
                        v = m.errorImage;
                    return !b || (b.indexOf("http://") > -1 || b.indexOf("https://") > -1) && !f.includes((0, p.ge)(b)) ? (0, i.jsx)(c(), (0, a.Z)((0, r.Z)({
                        src: (0, p.eC)(u) || "",
                        blurDataURL: (0, p.eC)(u) || "",
                        alt: t
                    }, d), {
                        unoptimized: !0,
                        crossOrigin: "anonymous"
                    })) : (0, i.jsx)(c(), (0, a.Z)((0, r.Z)({
                        src: b,
                        blurDataURL: b,
                        alt: t,
                        onError: v(u)
                    }, d), {
                        unoptimized: !0,
                        crossOrigin: "anonymous"
                    }))
                }
        },
        9087: function(e, t, n) {
            "use strict";
            n.d(t, {
                g: function() {
                    return u
                }
            });
            var r = n(828),
                a = n(7294),
                o = n(5869),
                i = n(414),
                s = n(9728),
                u = function(e, t) {
                    var n = (0, o.d)(),
                        u = (0, r.Z)((0, i.j)(e, t ? "open" : "close"), 2),
                        c = u[0],
                        l = u[1];
                    (0, a.useEffect)((function() {
                        document.body.style.overflow = "open" === c ? "hidden" : "overlay"
                    }), [c, n]);
                    var p = (0, a.useCallback)((function(e) {
                            return function(t) {
                                (0, s.lu)(t) && l(e || ("open" === c ? "close" : "open"))
                            }
                        }), [c, l]),
                        d = (0, a.useCallback)((function() {
                            l("close")
                        }), [l]),
                        f = (0, a.useCallback)((function(e) {
                            var t = (0, s.ej)("sportsPromotionInactive"),
                                n = new Date;
                            n.setHours(24, 0, 0, 0), (0, s.d8)("sportsPromotionInactive", (t || "") + e + ",", n, "interpark.com"), l("close")
                        }), [l]);
                    return {
                        isOpen: null !== c && void 0 !== c ? c : "close",
                        popupLayerHandler: p,
                        closePopup: d,
                        todayClosePopup: f
                    }
                }
        },
        5880: function(e, t, n) {
            "use strict";
            var r = n(5893),
                a = n(4184),
                o = n.n(a),
                i = n(7294),
                s = n(9087),
                u = n(6598),
                c = n.n(u),
                l = i.forwardRef((function(e, t) {
                    var n = e.children,
                        a = e.name,
                        u = e.title,
                        l = e.width,
                        p = e.height,
                        d = e.firstOpen,
                        f = e.hiddenClosBtn,
                        m = (0, s.g)(a, d),
                        b = m.isOpen,
                        v = m.popupLayerHandler,
                        _ = m.closePopup,
                        h = m.todayClosePopup;
                    return (0, i.useImperativeHandle)(t, (function() {
                        return {
                            closePopup: _,
                            todayClosePopup: h
                        }
                    })), b && "close" !== b ? (0, r.jsxs)("div", {
                        className: c().wrap,
                        children: [!f && (0, r.jsx)("button", {
                            type: "button",
                            onClick: v("close"),
                            className: o()(c().close, c().close_mobile),
                            children: (0, r.jsx)("span", {
                                className: c().blind,
                                children: "\ub2eb\uae30"
                            })
                        }), (0, r.jsx)("div", {
                            className: c().cont,
                            style: {
                                width: l,
                                height: p
                            },
                            children: (0, r.jsxs)("div", {
                                children: [(0, r.jsx)("h1", {
                                    className: c().blind,
                                    children: u
                                }), !f && (0, r.jsx)("button", {
                                    type: "button",
                                    onClick: v("close"),
                                    className: o()(c().close, c().close_pc),
                                    children: (0, r.jsx)("span", {
                                        className: c().blind,
                                        children: "\ub2eb\uae30"
                                    })
                                }), n]
                            })
                        })]
                    }) : null
                }));
            l.displayName = "LayerPopup", t.Z = l
        },
        414: function(e, t, n) {
            "use strict";
            n.d(t, {
                j: function() {
                    return i
                }
            });
            var r = n(2670),
                a = n(7294),
                o = {
                    values: new Map,
                    listeners: [],
                    subscribe: function(e) {
                        return function(t) {
                            var n = {
                                listener: t,
                                key: e
                            };
                            return o.listeners.push(n),
                                function() {
                                    o.listeners.splice(o.listeners.indexOf(n), 1)
                                }
                        }
                    },
                    getSnapshot: function(e, t) {
                        return function() {
                            return o.values.has(e) || o.values.set(e, t), o.values.get(e)
                        }
                    }
                };

            function i(e, t) {
                var n = (0, a.useSyncExternalStore)(o.subscribe(e), o.getSnapshot(e, t), (function() {
                        return t
                    })),
                    i = (0, a.useRef)(n);
                return i.current = n, [n, (0, a.useCallback)((function(t) {
                    var n = (0, r.Z)(t, Function) ? t(i.current) : t;
                    o.values.set(e, n), o.listeners.forEach((function(t) {
                        t.key === e && t.listener()
                    }))
                }), [e])]
            }
        },
        2751: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                __N_SSG: function() {
                    return Tt
                },
                default: function() {
                    return St
                }
            });
            var r = n(828),
                a = n(5893),
                o = n(7294),
                i = n(5152),
                s = n.n(i),
                u = n(4184),
                c = n.n(u),
                l = n(9728),
                p = n(6042),
                d = n(2344),
                f = n(1699),
                m = n(8),
                b = n.n(m),
                v = function(e) {
                    return b().tz(e, "YYYYMMDDHHmm", "Asia/Seoul").utc().toDate()
                },
                _ = n(5672),
                h = n.n(_),
                x = n(5219),
                g = function(e) {
                    var t = e.sportsMasterData,
                        n = function(e) {
                            var t = (0, o.useState)(void 0),
                                n = t[0],
                                r = t[1];
                            return (0, o.useEffect)((function() {
                                var t = (0, d.Z)(e, (function(e, t) {
                                    return (0, f.Z)(new Date, v(t.displayStartDate)) > 0 && (0, f.Z)(new Date, v(t.displayEndDate)) < 0 ? (null === e || void 0 === e ? void 0 : e.displayStartDate) ? (0, f.Z)(v(t.displayStartDate), v(e.displayStartDate)) > 0 ? (0, p.Z)({}, t) : e : t : e
                                }), {});
                                r(t)
                            }), [e]), {
                                currentTournaments: n
                            }
                        }(e.sportsTournamentsData).currentTournaments;
                    return (0, a.jsxs)("div", {
                        className: h().wrap,
                        style: {
                            backgroundImage: "url('".concat(t.topImageUrl || ((0, x.Z)("urlPrefix") || "") + "/images/bitmap.png", "')")
                        },
                        children: [(0, a.jsx)("div", {
                            className: h().main_img_title,
                            style: {
                                backgroundImage: "url('".concat((null === n || void 0 === n ? void 0 : n.imageUrl) || ((0, x.Z)("urlPrefix") || "") + "", "')")
                            }
                        }), (0, a.jsxs)("div", {
                            children: [(0, a.jsx)("div", {
                                className: h().team_wrap,
                                children: (0, a.jsxs)("div", {
                                    className: h().logo,
                                    children: [(0, a.jsx)("div", {
                                        style: {
                                            backgroundImage: "url('".concat((0, l.to)(null === n || void 0 === n ? void 0 : n.homeTeamCode) || ((0, x.Z)("urlPrefix") || "") + "", "')")
                                        }
                                    }), (0, a.jsx)("span", {
                                        children: null === n || void 0 === n ? void 0 : n.homeTeamName
                                    })]
                                })
                            }), (0, a.jsx)("div", {
                                className: "".concat(h().vs, " ").concat(t && [18, 25, 33, 39, 42].includes(t.seq) ? "" : h().vsActive)
                            }), (0, a.jsx)("div", {
                                className: h().team_wrap,
                                children: (0, a.jsxs)("div", {
                                    className: c()(h().logo, h().second_logo),
                                    children: [(0, a.jsx)("div", {
                                        style: {
                                            backgroundImage: "url('".concat((0, l.to)(null === n || void 0 === n ? void 0 : n.awayTeamCode) || ((0, x.Z)("urlPrefix") || "") + "", "')")
                                        }
                                    }), (0, a.jsx)("span", {
                                        children: null === n || void 0 === n ? void 0 : n.awayTeamName
                                    })]
                                })
                            })]
                        })]
                    })
                },
                w = n(9087),
                y = n(1163),
                k = n(5869),
                j = n(103),
                C = n(414),
                T = n(6518),
                S = n.n(T),
                D = function(e) {
                    var t = e.sportsMasterData,
                        n = (0, w.g)("captchaLayerPopup").popupLayerHandler,
                        i = (0, r.Z)((0, C.j)("isCertify", void 0), 1)[0],
                        s = function() {
                            var e = (0, k.d)(),
                                t = (0, y.useRouter)(),
                                n = (0, r.Z)((0, C.j)("isCertify", void 0), 1)[0];
                            return {
                                popupMobileTicket: (0, o.useCallback)((function(n) {
                                    (0, l.lu)(n) && (e ? t.push("/sports/popup/mobile/m-mobile-ticket") : (0, l.MI)("".concat((0, x.Z)("urlPrefix") || "", "/sports/popup/mobile-ticket"), "ticketGuide", 800, 930, 10, 10))
                                }), [e, t]),
                                linkMemberAuth: (0, o.useCallback)((function(t) {
                                    if ((0, l.lu)(t)) {
                                        var r = new j.w;
                                        e && r.setSettings({
                                            isMobile: !0
                                        }), r.privacyCertifyNew(n)
                                    }
                                }), [e]),
                                linkMemberAuthNew: (0, o.useCallback)((function(t, n) {
                                    if ((0, l.lu)(t)) {
                                        var r = new j.w;
                                        e && r.setSettings({
                                            isMobile: !0
                                        }), r.privacyCertifyNew(null !== n && void 0 !== n && n)
                                    }
                                }), [e])
                            }
                        }(),
                        u = s.popupMobileTicket,
                        c = s.linkMemberAuthNew;
                    return (0, a.jsx)("div", {
                        className: S().wrap,
                        children: (0, a.jsxs)("ul", {
                            children: [t.isUsedCaptchaInfo && (0, a.jsx)("li", {
                                role: "tab",
                                tabIndex: 0,
                                onClick: n(),
                                onKeyDown: n(),
                                children: (0, a.jsxs)("dl", {
                                    children: [(0, a.jsxs)("dt", {
                                        children: [(0, a.jsx)("span", {
                                            children: "\uc608\ub9e4 \uc804 \ud544\uc218 \uccb4\ud06c!"
                                        }), " ", (0, a.jsx)("span", {
                                            children: "\ubd80\uc815\uc608\ub9e4 \ubc29\uc9c0 \uc548\uc2ec \uc608\ub9e4"
                                        })]
                                    }), (0, a.jsx)("dd", {
                                        children: "\uc548\uc2ec\uc608\ub9e4"
                                    })]
                                })
                            }), t.isMobileTicket && (0, a.jsx)("li", {
                                role: "tab",
                                tabIndex: 0,
                                onClick: u,
                                onKeyDown: u,
                                children: (0, a.jsxs)("dl", {
                                    children: [(0, a.jsxs)("dt", {
                                        children: [(0, a.jsx)("span", {
                                            children: "\ubaa8\ubc14\uc77c\ud2f0\ucf13\uc73c\ub85c"
                                        }), " ", (0, a.jsx)("span", {
                                            children: "\uae30\ub2e4\ub9ac\uc9c0 \uc54a\uace0 \ubc14\ub85c \uc785\uc7a5!"
                                        })]
                                    }), (0, a.jsx)("dd", {
                                        children: "\ubaa8\ubc14\uc77c \ud2f0\ucf13"
                                    })]
                                })
                            }), t.isUsedCertify && (0, a.jsx)("li", {
                                role: "tab",
                                tabIndex: 0,
                                onClick: function(e) {
                                    return c(e, i)
                                },
                                onKeyDown: function(e) {
                                    return c(e, i)
                                },
                                children: (0, a.jsxs)("dl", {
                                    children: [(0, a.jsxs)("dt", {
                                        children: [(0, a.jsx)("span", {
                                            children: "\ube60\ub978 \uc608\ub9e4\ub97c \uc704\ud55c"
                                        }), " ", (0, a.jsx)("span", {
                                            children: "\uc608\ub9e4 \uc804 \ubbf8\ub9ac \ubcf8\uc778 \ud655\uc778"
                                        })]
                                    }), (0, a.jsx)("dd", {
                                        children: "\ud68c\uc6d0\ubcf8\uc778\uc778\uc99d"
                                    })]
                                })
                            })]
                        })
                    })
                },
                N = n(6905),
                Z = n.n(N),
                I = function(e) {
                    var t = function(e, t) {
                            var n = (0, k.d)(),
                                r = (0, o.useState)(void 0),
                                a = r[0],
                                i = r[1];
                            return (0, o.useEffect)((function() {
                                i(e["".concat(t).concat(n ? "_mo" : "")])
                            }), [e, n, t]), {
                                mdBanner: a,
                                bannerLinkAction: (0, o.useCallback)((function(e) {
                                    return function(t) {
                                        (0, l.lu)(t) && (location.href = e)
                                    }
                                }), [])
                            }
                        }(e.bannerData, e.subGroupOptions),
                        n = t.mdBanner,
                        r = t.bannerLinkAction;
                    return (0, a.jsx)(a.Fragment, {
                        children: null === n || void 0 === n ? void 0 : n.map((function(e, t) {
                            return (0, a.jsx)("div", {
                                role: "button",
                                tabIndex: 0,
                                onClick: r(e.link),
                                onKeyDown: r(e.link),
                                className: Z().wrap,
                                style: {
                                    backgroundImage: "url('".concat(e.imageUrl, "')")
                                },
                                children: e.title
                            }, t)
                        }))
                    })
                },
                M = function() {
                    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        t = e.baseIntervalMs,
                        n = void 0 === t ? 3e4 : t,
                        r = e.getAdaptiveInterval,
                        a = (0, o.useState)((function() {
                            return new Date
                        })),
                        i = a[0],
                        s = a[1],
                        u = (0, o.useRef)(null),
                        c = (0, o.useRef)(Date.now()),
                        l = (0, o.useRef)(!1),
                        p = (0, o.useCallback)((function(e) {
                            return r ? r(e) : n
                        }), [n, r]),
                        d = (0, o.useCallback)((function() {
                            if (!l.current) {
                                l.current = !0;
                                var e = function() {
                                    var t = Date.now(),
                                        n = new Date(t),
                                        r = p(n);
                                    t - c.current >= r && (s(n), c.current = t), l.current && (u.current = requestAnimationFrame(e))
                                };
                                u.current = requestAnimationFrame(e)
                            }
                        }), [p]),
                        f = (0, o.useCallback)((function() {
                            l.current = !1, u.current && (cancelAnimationFrame(u.current), u.current = null)
                        }), []),
                        m = (0, o.useCallback)((function() {
                            f(), d()
                        }), [d, f]);
                    return (0, o.useEffect)((function() {
                        return d(), f
                    }), [d, f]), (0, o.useEffect)((function() {
                        var e = function() {
                            "visible" === document.visibilityState ? m() : f()
                        };
                        return document.addEventListener("visibilitychange", e),
                            function() {
                                document.removeEventListener("visibilitychange", e)
                            }
                    }), [m, f]), {
                        currentTime: i,
                        isRunning: l.current,
                        start: d,
                        stop: f,
                        restart: m
                    }
                },
                P = function(e) {
                    return b().tz(e, "YYYYMMDDHHmm", "Asia/Seoul").utc().toDate()
                },
                A = function(e, t) {
                    var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3e4,
                        r = (0, o.useCallback)((function(e) {
                            var n = e.displayStartDate,
                                r = e.displayEndDate;
                            if (!n || !r) return console.warn("Missing display dates for event validation"), !1;
                            if ("" === n || "" === r) return console.warn("Empty display dates for event validation"), !1;
                            try {
                                var a = P(n),
                                    o = P(r);
                                return !(a >= o) && ((0, f.Z)(t, a) >= 0 && (0, f.Z)(t, o) <= 0)
                            } catch (i) {
                                return console.warn("Invalid date format in isDisplayDateValid:", i), !1
                            }
                        }), [t]),
                        a = (0, o.useCallback)((function(t) {
                            if (!e || 0 === e.length) return n;
                            var r = 1 / 0,
                                a = !0,
                                o = !1,
                                i = void 0;
                            try {
                                for (var s, u = e[Symbol.iterator](); !(a = (s = u.next()).done); a = !0) {
                                    var c = s.value,
                                        l = c.displayStartDate,
                                        p = c.displayEndDate;
                                    if (l && p) try {
                                        var d = P(l),
                                            m = P(p);
                                        if (d >= m) continue;
                                        var b = 1e3 * Math.abs((0, f.Z)(d, t)),
                                            v = 1e3 * Math.abs((0, f.Z)(m, t));
                                        r = Math.min(r, b, v)
                                    } catch (_) {
                                        continue
                                    }
                                }
                            } catch (h) {
                                o = !0, i = h
                            } finally {
                                try {
                                    a || null == u.return || u.return()
                                } finally {
                                    if (o) throw i
                                }
                            }
                            return r <= 6e4 ? 100 : r <= 3e5 ? 1e3 : r <= 6e5 ? 5e3 : n
                        }), [e, n]),
                        i = (0, o.useMemo)((function() {
                            return e && 0 !== e.length ? e.filter(r) : []
                        }), [e, r]),
                        s = (0, o.useCallback)((function(e) {
                            var n = e.displayStartDate,
                                r = e.displayEndDate;
                            if (!n || !r) return {
                                isValid: !1,
                                status: "missing-fields",
                                error: "Missing display dates for validation"
                            };
                            if ("" === n || "" === r) return {
                                isValid: !1,
                                status: "empty-fields",
                                error: "Empty display dates for validation"
                            };
                            try {
                                var a = P(n),
                                    o = P(r);
                                if (a >= o) return {
                                    isValid: !1,
                                    status: "invalid-date-range",
                                    error: "startDate >= endDate",
                                    startDate: n,
                                    endDate: r
                                };
                                var i = (0, f.Z)(a, t),
                                    s = (0, f.Z)(o, t);
                                return i > 0 ? {
                                    isValid: !1,
                                    status: "before-start",
                                    secondsToStart: i,
                                    startDate: n
                                } : s <= 0 ? {
                                    isValid: !1,
                                    status: "after-end",
                                    endDate: r
                                } : {
                                    isValid: !0,
                                    status: "active",
                                    secondsToEnd: s
                                }
                            } catch (u) {
                                return {
                                    isValid: !1,
                                    status: "error",
                                    error: u
                                }
                            }
                        }), [t]),
                        u = (0, o.useMemo)((function() {
                            return {
                                totalItems: e.length,
                                validCount: i.length,
                                hiddenCount: e.length - i.length
                            }
                        }), [e.length, i.length]);
                    return (0, p.Z)({
                        validItems: i,
                        isDisplayDateValid: r,
                        getItemValidation: s,
                        getAdaptiveInterval: a
                    }, u)
                },
                H = n(9347),
                R = function() {
                    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        t = e.fps,
                        n = void 0 === t ? 1 : t,
                        r = e.getAdaptiveFps,
                        a = (0, o.useState)(new Date),
                        i = a[0],
                        s = a[1],
                        u = (0, o.useState)(!1),
                        c = u[0],
                        l = u[1],
                        p = (0, o.useState)(null),
                        d = p[0],
                        f = p[1],
                        m = (0, o.useState)(!0),
                        b = m[0],
                        v = m[1],
                        _ = (0, o.useState)(0),
                        h = _[0],
                        x = _[1],
                        g = (0, o.useCallback)((function() {
                            return H.F.getCurrentServerTime()
                        }), []),
                        w = (0, o.useRef)(0),
                        y = (0, o.useRef)(n),
                        k = (0, o.useRef)(1e3 / Math.max(1, Math.min(60, n)));
                    return (0, o.useEffect)((function() {
                        var e = H.F.subscribe((function(e) {
                            var t = performance.now();
                            if (t - w.current >= k.current) {
                                if (r) {
                                    var n = Math.max(0, Math.min(60, r(e)));
                                    n !== y.current && (y.current = n, k.current = 1e3 / n)
                                }
                                s(e), w.current = t
                            }
                            var a = e.getTime() - Date.now();
                            x(a), v(Math.abs(a) < 6e4), l(!1), f(null)
                        }));
                        return function() {
                            e()
                        }
                    }), [r]), (0, o.useEffect)((function() {
                        if (!r) {
                            var e = 1e3 / Math.max(1, Math.min(60, n));
                            k.current = e, y.current = n
                        }
                    }), [n, r]), {
                        serverTime: i,
                        getCurrentServerTime: g,
                        isLoading: c,
                        error: d,
                        timeDrift: h,
                        isSynced: b
                    }
                },
                E = n(7568),
                O = n(4051),
                B = n.n(O),
                L = n(7862),
                Y = n.n(L),
                U = function(e) {
                    var t = e.children,
                        n = e.type,
                        r = e.subText,
                        o = e.btnAction;
                    return (0, a.jsxs)("button", {
                        className: c()(Y().btn, Y()[n]),
                        onClick: o,
                        suppressHydrationWarning: !0,
                        children: [t, r && (0, a.jsx)("span", {
                            className: Y().sub_text,
                            suppressHydrationWarning: !0,
                            children: r
                        })]
                    })
                },
                q = n(459),
                z = n(1381),
                V = n(2298),
                F = n(4002),
                G = n(3006),
                W = function(e, t, n) {
                    if ((0, z.Z)(e)) return (0, V.Z)(e, t, {
                        locale: G.Z
                    });
                    if (!n) return "";
                    try {
                        return (0, V.Z)((0, F.Z)(e, n, 0), t, {
                            locale: G.Z
                        })
                    } catch (r) {
                        return ""
                    }
                },
                K = n(962),
                J = n(9910),
                X = n(5586),
                Q = n(7632);
            (function() {
                var e = (0, E.Z)(B().mark((function e(t) {
                    var n, r;
                    return B().wrap((function(e) {
                        for (;;) switch (e.prev = e.next) {
                            case 0:
                                return n = "/goods/".concat(t, "/sessioncontrol"), e.next = 3, (0, K.qU)()(n);
                            case 3:
                                return r = e.sent, e.abrupt("return", "Y" === r.data);
                            case 5:
                            case "end":
                                return e.stop()
                        }
                    }), e)
                })))
            })(),
            function() {
                var e = (0, E.Z)(B().mark((function e(t, n) {
                    var r, a;
                    return B().wrap((function(e) {
                        for (;;) switch (e.prev = e.next) {
                            case 0:
                                return (r = new URLSearchParams).append("groupCode", t.goodsCode), r.append("d", n ? "m" : "s"), r.append("pid", t.goodsCode), r.append("Tiki", ""), r.append("Point", ""), r.append("PlayDate", t.playDate), r.append("PlaySeq", t.playSeq), r.append("BizCode", ""), r.append("BizMemberCode", ""), "/session/auth", e.next = 13, (0, K.z3)("/session/auth", r);
                            case 13:
                                return a = e.sent, e.abrupt("return", a.errType ? "" : a);
                            case 15:
                            case "end":
                                return e.stop()
                        }
                    }), e)
                })))
            }();

            function $(e) {
                var t = e.toLowerCase();
                return t.includes("android") ? t.includes("interpark") ? "ANDROID" : "MWEB" : /iphone|ipad|ipod|ios/.test(t) ? t.includes("interpark") ? "IOS" : "MWEB" : "PC"
            }
            var ee = function() {
                    var e = (0, E.Z)(B().mark((function e(t, n, r, a, o) {
                        var i, s, u, c, l, d, f;
                        return B().wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return i = t.goodsCode, s = "Y" === a ? "iop" : n || "PC" !== r ? "mo" : "sp", "N", u = t.playDate, c = t.playSeq, l = new URLSearchParams((0, p.Z)({
                                        channelCode: s,
                                        preSales: "N",
                                        playDate: u,
                                        playSeq: c
                                    }, o ? {
                                        bizCode: o
                                    } : {})), d = "/goods/".concat(i, "/waiting?").concat(l.toString()), e.next = 9, (0, K.qU)()(d);
                                case 9:
                                    return f = e.sent, e.abrupt("return", f.data);
                                case 11:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })));
                    return function(t, n, r, a, o) {
                        return e.apply(this, arguments)
                    }
                }(),
                te = function() {
                    var e = (0, E.Z)(B().mark((function e(t) {
                        var n, r, a;
                        return B().wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return n = t.goodsCode, r = "/goods/".concat(n, "/onestopControl"), e.next = 4, (0, K.qU)()(r);
                                case 4:
                                    return a = e.sent, e.abrupt("return", a.data);
                                case 6:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })));
                    return function(t) {
                        return e.apply(this, arguments)
                    }
                }(),
                ne = function(e) {
                    window.WebAppInterface && window.WebAppInterface.openOneStop ? window.WebAppInterface.openOneStop(e) : window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.openOneStop ? window.webkit.messageHandlers.openOneStop.postMessage(e) : window.location.href = e
                },
                re = function() {
                    var e = (0, E.Z)(B().mark((function e(t, n, r, a, o) {
                        var i;
                        return B().wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if ((0, Q.bg)()) {
                                        e.next = 3;
                                        break
                                    }
                                    return (0, Q.lA)(null !== r && void 0 !== r && r), e.abrupt("return");
                                case 3:
                                    return i = new j.w, r && i.setSettings({
                                        isMobile: !0
                                    }), e.next = 7, i.privacyCheckNew(n);
                                case 7:
                                    if (e.sent) {
                                        e.next = 9;
                                        break
                                    }
                                    return e.abrupt("return");
                                case 9:
                                    return e.next = 11, ae(t, r, a, o);
                                case 11:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })));
                    return function(t, n, r, a, o) {
                        return e.apply(this, arguments)
                    }
                }(),
                ae = function() {
                    var e = (0, E.Z)(B().mark((function e(t, n, r, a) {
                        var o, i, s, u, c, p;
                        return B().wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return o = (0, l.z)(), i = $(navigator.userAgent), e.next = 4, te(t);
                                case 4:
                                    return s = e.sent, e.next = 7, ee(t, n, i, s, a);
                                case 7:
                                    if (u = e.sent) {
                                        e.next = 10;
                                        break
                                    }
                                    return e.abrupt("return");
                                case 10:
                                    if ("N" !== u) {
                                        e.next = 13;
                                        break
                                    }
                                    return oe(t, o, n, r), e.abrupt("return");
                                case 13:
                                    if ("Y" !== s) {
                                        e.next = 16;
                                        break
                                    }
                                    return n ? (r && r.close(), ne(u)) : window.location.href = u, e.abrupt("return");
                                case 16:
                                    if (!o.isTicketApp) {
                                        e.next = 21;
                                        break
                                    }
                                    return c = (0, l.gn)() && Number(o.appVer.replace(/\./g, "")) >= 539 && Number(o.appVer.replace(/\./g, "")) <= 545 ? encodeURIComponent("".concat(u, "&app_header_state=hide")) : "".concat(u, "&app_header_state=hide"), p = Number(o.appVer.replace(/\./g, "")) < 466 && (0, l.Dt)() ? c : "interparkapp://popup?title=&url=".concat(encodeURIComponent(c)), window.location.href = p, e.abrupt("return");
                                case 21:
                                    if (!n || !r) {
                                        e.next = 24;
                                        break
                                    }
                                    return r.location.replace(u), e.abrupt("return");
                                case 24:
                                    window.open(u, "OneStopPopup", "top=10, left=10, width=900, height=682, scrollbars=no");
                                case 25:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })));
                    return function(t, n, r, a) {
                        return e.apply(this, arguments)
                    }
                }(),
                oe = function(e, t, n, r) {
                    var a = {
                            GroupCode: e.goodsCode,
                            Point: "",
                            Tiki: "",
                            PlayDate: e.playDate,
                            PlaySeq: e.playSeq,
                            BizCode: "",
                            BizMemberCode: ""
                        },
                        o = "".concat((0, x.Z)("oldPcOnestop"), "/SportsBook/BookSession.asp?").concat((0, l.tr)(a));
                    n && (o = "".concat((0, x.Z)("newMoOnestop"), "/?goodsCode=").concat(e.goodsCode)), t.isTicketApp ? (o = "".concat(o, "&app_header_state=hide"), window.location.href = "interparkapp://popup?title=&url=".concat(encodeURIComponent(o))) : n && r ? r.location.replace(o) : window.open(o, "OneStopPopup", "top=10, left=10, width=900, height=682, scrollbars=no")
                },
                ie = function(e, t, n) {
                    switch (e) {
                        case "Y":
                            var r = (c = n || "", b().tz(c, "YYYYMMDDHHmm", "Asia/Seoul").utc().toDate()),
                                a = (0, J.Z)(r, t);
                            if (a <= 0) return {
                                btnText: "\uc608\ub9e4\ud558\uae30",
                                btnType: "bg"
                            };
                            if (a >= 36e5) return {
                                btnText: "\ud310\ub9e4\uc608\uc815",
                                btnType: "border",
                                btnSubText: n ? W(n, "MM\uc6d4 dd\uc77c HH\uc2dc \uc624\ud508", "yyyyMMddHHmm") : void 0
                            };
                            var o = "";
                            if (a > 0) {
                                var i = (0, X.Z)({
                                        start: t,
                                        end: r
                                    }),
                                    s = i.minutes || 0,
                                    u = i.seconds || 0;
                                o = "\ub0a8\uc740\uc2dc\uac04 ".concat(s, ":").concat(u.toString().padStart(2, "0"))
                            }
                            return {
                                btnText: "\ud310\ub9e4\uc608\uc815", btnType: "border", btnSubText: o || (n ? W(n, "MM\uc6d4 dd\uc77c HH\uc2dc \uc624\ud508", "yyyyMMddHHmm") : void 0)
                            };
                        case "D":
                            return {
                                btnText: "\ud310\ub9e4\uc608\uc815", btnType: "border", btnSubText: n ? W(n, "MM\uc6d4 dd\uc77c HH\uc2dc \uc624\ud508", "yyyyMMddHHmm") : void 0
                            };
                        case "C":
                            return {
                                btnText: "\uacbd\uae30\ucde8\uc18c", btnType: "disabled"
                            };
                        case "F":
                            return {
                                btnText: "\ud310\ub9e4\ub9c8\uac10", btnType: "disabled"
                            };
                        default:
                            return {
                                btnText: "", btnType: ""
                            }
                    }
                    var c
                },
                se = n(1159),
                ue = n.n(se),
                ce = function() {
                    var e = (0, k.d)(),
                        t = (0, r.Z)((0, C.j)("modalPopup", null), 2),
                        n = t[0],
                        a = t[1],
                        o = function() {
                            var t = (0, E.Z)(B().mark((function t(n) {
                                return B().wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if ((0, Q.bg)()) {
                                                t.next = 3;
                                                break
                                            }
                                            return (0, Q.lA)(e), t.abrupt("return");
                                        case 3:
                                            a(n);
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })));
                            return function(e) {
                                return t.apply(this, arguments)
                            }
                        }();
                    return {
                        isMobile: e,
                        open: !!n,
                        tItem: null !== n && void 0 !== n ? n : null,
                        openPopup: o,
                        closePopup: function() {
                            a(null)
                        }
                    }
                },
                le = n(9815);
            var pe, de = function(e) {
                    var t = e.tItem,
                        n = ce().openPopup,
                        i = (0, r.Z)((0, C.j)("isCertify", void 0), 1)[0],
                        s = function() {
                            var e = (0, k.d)(),
                                t = (0, l.z)(),
                                n = (0, o.useCallback)((function(n, r) {
                                    return function() {
                                        var a = (0, E.Z)(B().mark((function a(o) {
                                            var i, s, u;
                                            return B().wrap((function(a) {
                                                for (;;) switch (a.prev = a.next) {
                                                    case 0:
                                                        if ((0, l.lu)(o)) {
                                                            a.next = 2;
                                                            break
                                                        }
                                                        return a.abrupt("return");
                                                    case 2:
                                                        if ((0, Q.bg)()) {
                                                            a.next = 5;
                                                            break
                                                        }
                                                        return (0, Q.lA)(e), a.abrupt("return");
                                                    case 5:
                                                        return i = new j.w, e && i.setSettings({
                                                            isMobile: !0
                                                        }), a.next = 9, i.privacyCheckNew(r);
                                                    case 9:
                                                        return s = null, a.next = 12, te(n);
                                                    case 12:
                                                        return u = a.sent, e && !t.isTicketApp && (0, Q.bg)() && "N" === u && (s = window.open("", "OneStopPopup")), a.next = 16, re(n, r, e, s);
                                                    case 16:
                                                    case "end":
                                                        return a.stop()
                                                }
                                            }), a)
                                        })));
                                        return function(e) {
                                            return a.apply(this, arguments)
                                        }
                                    }()
                                }), [e, t.isTicketApp]);
                            return {
                                revBtnAction: n
                            }
                        }().revBtnAction,
                        u = (0, o.useMemo)((function() {
                            return e = t.bookingStartDate || "", b().tz(e, "YYYYMMDDHHmm", "Asia/Seoul").utc().toDate();
                            var e
                        }), [t.bookingStartDate]),
                        c = (0, o.useCallback)((function(e) {
                            if (!t.bookingStartDate) return 1;
                            var n = (0, f.Z)(u, e);
                            return n <= 10 ? 30 : n <= 60 ? 10 : n <= 300 ? 5 : n <= 600 ? 2 : 1
                        }), [u, t.bookingStartDate]),
                        p = R({
                            getAdaptiveFps: c
                        }).serverTime,
                        d = (0, o.useMemo)((function() {
                            return ie(t.goodsStatus, p, t.bookingStartDate)
                        }), [t.goodsStatus, t.bookingStartDate, p]),
                        m = (0, o.useMemo)((function() {
                            return "C" === t.goodsStatus ? (0, a.jsx)("a", {
                                className: ue().cancel_tooltip,
                                children: (0, a.jsx)(q.Z, {
                                    src: "".concat((0, x.Z)("urlPrefix") || "", "/images/icon-4-etc-tooltip.png"),
                                    alt: "\ucde8\uc18c \uc548\ub0b4",
                                    layout: "fixed",
                                    defImgRatio: "H",
                                    width: 15,
                                    height: 15
                                })
                            }) : void 0
                        }), [t.goodsStatus]),
                        v = "Y" === t.goodsStatus,
                        _ = (0, o.useMemo)((function() {
                            return (0, J.Z)(p, u) >= 0
                        }), [p, u]),
                        h = function(e) {
                            var t = (0, o.useRef)(!1),
                                n = (0, o.useRef)(e);
                            return n.current = e, (0, o.useCallback)((0, E.Z)(B().mark((function e() {
                                var r, a, o, i, s = arguments;
                                return B().wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            for (r = s.length, a = new Array(r), o = 0; o < r; o++) a[o] = s[o];
                                            if (!t.current) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 3:
                                            return t.current = !0, e.prev = 4, e.next = 8, (i = n).current.apply(i, (0, le.Z)(a));
                                        case 8:
                                            return e.abrupt("return", e.sent);
                                        case 9:
                                            return e.prev = 9, t.current = !1, e.finish(9);
                                        case 12:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [4, , 9, 12]
                                ])
                            }))), [])
                        }(function() {
                            var e = (0, E.Z)(B().mark((function e(r) {
                                var a;
                                return B().wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (42 !== t.seq) {
                                                e.next = 3;
                                                break
                                            }
                                            return n(t), e.abrupt("return");
                                        case 3:
                                            if (v && _) {
                                                e.next = 5;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 5:
                                            return e.prev = 5, a = s(t, null !== i && void 0 !== i && i), e.abrupt("return", a(r));
                                        case 8:
                                            return e.prev = 8, e.next = 11, new Promise((function(e) {
                                                setTimeout(e, 1e3)
                                            }));
                                        case 11:
                                            return e.finish(8);
                                        case 12:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [5, , 8, 12]
                                ])
                            })));
                            return function(t) {
                                return e.apply(this, arguments)
                            }
                        }());
                    return (0, a.jsxs)("div", {
                        className: ue().wrap,
                        children: [(0, a.jsxs)("div", {
                            className: ue().block1,
                            children: [(0, a.jsxs)("p", {
                                children: [(0, a.jsx)("span", {
                                    className: ue().tournament_count,
                                    children: t.title
                                }), (0, a.jsxs)("span", {
                                    className: ue().date_time,
                                    children: [W(t.playDate, "MM.dd(E)", "yyyyMMdd"), " ", W(t.playTime, "HH:mm", "HHmm")]
                                })]
                            }), (0, a.jsx)("span", {
                                children: t.placeName
                            })]
                        }), (0, a.jsx)("div", {
                            className: ue().block2,
                            children: (0, a.jsxs)(U, {
                                type: d.btnType,
                                subText: d.btnSubText,
                                btnAction: h,
                                children: [d.btnText, " ", m]
                            })
                        })]
                    })
                },
                fe = o.memo(de),
                me = n(6761),
                be = n.n(me),
                ve = function(e) {
                    var t = e.sportsGoodsData,
                        n = function(e) {
                            var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3e4,
                                n = R({
                                    fps: 5
                                }),
                                r = n.serverTime,
                                a = n.getCurrentServerTime,
                                o = n.error,
                                i = n.isSynced,
                                s = A(e, r, t);
                            M({
                                baseIntervalMs: t,
                                getAdaptiveInterval: s.getAdaptiveInterval
                            });
                            var u = a(),
                                c = A(e, u, t);
                            return {
                                currentTime: u,
                                validItems: c.validItems,
                                isDisplayDateValid: c.isDisplayDateValid,
                                getItemValidation: c.getItemValidation,
                                totalItems: c.totalItems,
                                validCount: c.validCount,
                                hiddenCount: c.hiddenCount,
                                isServerTimeSynced: i,
                                serverTimeError: o
                            }
                        }(e.sportsTournamentsData, 3e4),
                        r = n.validItems,
                        i = (0, o.useMemo)((function() {
                            return new Set(r.map((function(e) {
                                return e.tournamentSeq
                            })))
                        }), [r]);
                    return (0, a.jsx)("div", {
                        className: be().wrap,
                        children: (0, a.jsx)("ul", {
                            children: t && t.filter((function(e) {
                                var t = i.has(e.tournamentSeq),
                                    n = "N" !== e.goodsStatus;
                                return t && n
                            })).map((function(e) {
                                return (0, a.jsx)("li", {
                                    children: (0, a.jsx)(fe, {
                                        tItem: e
                                    })
                                }, "".concat(e.seq, "-").concat(e.goodsCode))
                            }))
                        })
                    })
                },
                _e = n(3871),
                he = n(458),
                xe = n.n(he),
                ge = (0, o.createContext)({
                    actTab: "",
                    setActTab: function() {
                        return function() {}
                    }
                }),
                we = function(e) {
                    var t = e.children,
                        n = e.activeTab,
                        r = (0, o.useState)(n),
                        i = r[0],
                        s = r[1],
                        u = (0, o.useCallback)((function(e) {
                            return function(t) {
                                (0, l.lu)(t) && s(e)
                            }
                        }), []);
                    return (0, a.jsx)(ge.Provider, {
                        value: {
                            actTab: i,
                            setActTab: u
                        },
                        children: (0, a.jsx)("div", {
                            className: xe().wrap,
                            children: t
                        })
                    })
                },
                ye = function(e) {
                    var t = e.children,
                        n = e.navTabName,
                        r = (0, o.useContext)(ge).actTab;
                    return (0, a.jsx)("div", {
                        className: c()(xe().item, n === r && xe().active),
                        children: t
                    })
                },
                ke = function(e) {
                    var t = e.children;
                    return (0, a.jsx)("ul", {
                        role: "menu",
                        children: t
                    })
                },
                je = function(e) {
                    var t = e.children,
                        n = e.tabName,
                        r = (0, o.useContext)(ge),
                        i = r.actTab,
                        s = r.setActTab;
                    return (0, a.jsx)("li", {
                        role: "menuitem",
                        tabIndex: 0,
                        onClick: s(n),
                        onKeyDown: s(n),
                        className: c()(n === i && xe().active),
                        children: t
                    })
                },
                Ce = n(2318),
                Te = n.n(Ce),
                Se = n(4911),
                De = function(e) {
                    var t = function(e) {
                        var t = (0, o.useState)({}),
                            n = t[0],
                            r = t[1];
                        return (0, o.useEffect)((function() {
                            var t = (0, Se.Z)(e, "tabNo");
                            r(t)
                        }), [e]), {
                            tabsData: n
                        }
                    }(e.sportsTabsData).tabsData;
                    return (0, a.jsx)("div", {
                        className: Te().wrap,
                        children: (0, a.jsxs)(we, {
                            activeTab: "1",
                            children: [(0, a.jsx)(ke, {
                                children: (0, _e.Z)(t, (function(e, t) {
                                    return (0, a.jsx)(je, {
                                        tabName: t,
                                        children: e[0].tabTitle
                                    }, t)
                                }))
                            }), (0, _e.Z)(t, (function(e, t) {
                                return (0, a.jsx)(ye, {
                                    navTabName: t,
                                    children: (0, a.jsx)("div", {
                                        className: Te().content_tab,
                                        children: e.map((function(e, t) {
                                            return (0, a.jsxs)("div", {
                                                className: Te().content_block,
                                                children: [e.subTitle && (0, a.jsx)("h3", {
                                                    children: e.subTitle
                                                }), (0, a.jsx)("div", {
                                                    dangerouslySetInnerHTML: {
                                                        __html: e.subContents
                                                    }
                                                })]
                                            }, t)
                                        }))
                                    })
                                }, t)
                            }))]
                        })
                    })
                },
                Ne = n(1911),
                Ze = n(8494),
                Ie = n(5880),
                Me = n(6598),
                Pe = n.n(Me),
                Ae = function(e) {
                    var t, n, r = e.isCaptchaFix,
                        i = (t = Pe().pagination, n = Pe().active, {
                            isMobile: (0, k.d)(),
                            swiperPagination: (0, o.useMemo)((function() {
                                return {
                                    clickable: !0,
                                    clickableClass: t,
                                    bulletActiveClass: n
                                }
                            }), [t, n])
                        }),
                        s = i.swiperPagination;
                    return i.isMobile ? (0, a.jsx)(Ie.Z, {
                        name: "captchaLayerPopup",
                        firstOpen: r,
                        title: "\uc548\uc2ec\uc608\ub9e4 \uc548\ub0b4\ubb38\uad6c",
                        children: (0, a.jsx)("div", {
                            className: Pe().mobile,
                            style: {
                                width: 330,
                                height: 512
                            },
                            children: (0, a.jsxs)(Ze.tq, {
                                className: Pe().swiper,
                                modules: [Ne.s5, Ne.tl],
                                pagination: s,
                                slidesPerView: 1,
                                observer: !0,
                                observeParents: !0,
                                simulateTouch: !(0, l.gn)() && !(0, l.Dt)(),
                                children: [(0, a.jsx)(Ze.o5, {
                                    children: (0, a.jsx)(q.Z, {
                                        src: "".concat((0, x.Z)("ticketImageUrl"), "/TicketImage/uidev/mticket/images/pages/bridge/kboBridge/captcha_info01.png"),
                                        alt: "\uc548\uc2ec\uc608\ub9e4",
                                        layout: "fixed",
                                        placeholder: "blur",
                                        defImgRatio: "V",
                                        width: 330,
                                        height: 482
                                    })
                                }), (0, a.jsx)(Ze.o5, {
                                    children: (0, a.jsx)(q.Z, {
                                        src: "".concat((0, x.Z)("ticketImageUrl"), "/TicketImage/uidev/mticket/images/pages/bridge/kboBridge/captcha_info02.png"),
                                        alt: "\uc548\uc2ec\uc608\ub9e4",
                                        layout: "fixed",
                                        placeholder: "blur",
                                        defImgRatio: "V",
                                        width: 330,
                                        height: 482
                                    })
                                })]
                            })
                        })
                    }) : (0, a.jsx)(a.Fragment, {
                        children: (0, a.jsx)(Ie.Z, {
                            name: "captchaLayerPopup",
                            firstOpen: r,
                            title: "\uc548\uc2ec\uc608\ub9e4 \uc548\ub0b4\ubb38\uad6c",
                            children: (0, a.jsx)("div", {
                                className: Pe().pc,
                                style: {
                                    width: 540,
                                    height: 486
                                },
                                children: (0, a.jsx)(q.Z, {
                                    src: "".concat((0, x.Z)("ticketImageUrl"), "/TicketImage/uidev/desktop/images/pages/category/sports/kboBridge/reserve_layer.jpg"),
                                    alt: "\uc548\uc2ec\uc608\ub9e4",
                                    layout: "fixed",
                                    placeholder: "blur",
                                    defImgRatio: "H",
                                    width: 540,
                                    height: 486
                                })
                            })
                        })
                    })
                },
                He = n(6481),
                Re = n(9396),
                Ee = n(3768),
                Oe = n.n(Ee),
                Be = function(e) {
                    var t, n = e.tItem,
                        o = e.btnType,
                        i = e.btnSubText,
                        s = e.btnText,
                        u = e.btnIcon,
                        c = e.revBtnAction,
                        p = (0, r.Z)((0, C.j)("isCertify", void 0), 1)[0];
                    return (0, a.jsxs)("div", {
                        className: Oe().wrap,
                        children: [(0, a.jsxs)("div", {
                            className: Oe().block1,
                            children: [(0, a.jsxs)("span", {
                                className: Oe().date_time,
                                children: [W(n.playDate, "MM.dd(E)", "yyyyMMdd"), " ", W(n.playTime, "HH:mm", "HHmm")]
                            }), (0, a.jsx)("span", {
                                children: n.placeName
                            })]
                        }), (0, a.jsxs)("div", {
                            className: Oe().block2,
                            children: [(0, a.jsxs)("div", {
                                children: [(0, a.jsx)(q.Z, {
                                    src: (0, l.bi)(n.homeTeamCode),
                                    alt: n.homeTeamName,
                                    layout: "fixed",
                                    placeholder: "blur",
                                    defImgRatio: "H",
                                    width: 88,
                                    height: 88
                                }), (0, a.jsx)("span", {
                                    children: n.homeTeamName
                                })]
                            }), (0, a.jsxs)("div", {
                                children: [(0, a.jsx)(q.Z, {
                                    src: (0, l.bi)(n.awayTeamCode),
                                    alt: n.awayTeamName,
                                    layout: "fixed",
                                    placeholder: "blur",
                                    defImgRatio: "H",
                                    width: 88,
                                    height: 88
                                }), (0, a.jsx)("span", {
                                    children: n.awayTeamName
                                })]
                            })]
                        }), (0, a.jsx)("div", {
                            className: Oe().block3,
                            children: (0, a.jsxs)(U, {
                                type: o,
                                subText: i,
                                btnAction: "Y" === n.goodsStatus && (0, f.Z)(new Date, (t = n.bookingStartDate || "", b().tz(t, "YYYYMMDDHHmm", "Asia/Seoul").utc().toDate())) >= 0 ? c(n, null !== p && void 0 !== p && p) : void 0,
                                children: [s, " ", u]
                            })
                        })]
                    })
                },
                Le = n(7335),
                Ye = n.n(Le),
                Ue = function(e) {
                    var t = e.sportsGoodsData,
                        n = function() {
                            var e = (0, k.d)(),
                                t = (0, l.z)(),
                                n = (0, o.useCallback)((function(n, r) {
                                    return function() {
                                        var a = (0, E.Z)(B().mark((function a(o) {
                                            var i, s, u;
                                            return B().wrap((function(a) {
                                                for (;;) switch (a.prev = a.next) {
                                                    case 0:
                                                        if ((0, l.lu)(o)) {
                                                            a.next = 2;
                                                            break
                                                        }
                                                        return a.abrupt("return");
                                                    case 2:
                                                        if ((0, Q.bg)()) {
                                                            a.next = 5;
                                                            break
                                                        }
                                                        return (0, Q.lA)(e), a.abrupt("return");
                                                    case 5:
                                                        return i = new j.w, e && i.setSettings({
                                                            isMobile: !0
                                                        }), a.next = 9, i.privacyCheckNew(r);
                                                    case 9:
                                                        return s = null, a.next = 12, te(n);
                                                    case 12:
                                                        u = a.sent, e && !t.isTicketApp && (0, Q.bg)() && "N" === u && (s = window.open("", "OneStopPopup")), re(n, r, e, s);
                                                    case 15:
                                                    case "end":
                                                        return a.stop()
                                                }
                                            }), a)
                                        })));
                                        return function(e) {
                                            return a.apply(this, arguments)
                                        }
                                    }()
                                }), [e]),
                                r = R({
                                    fps: 1
                                }).serverTime;
                            return {
                                getGoodsStatus: (0, o.useCallback)((function(e, t) {
                                    return ie(e, r, t)
                                }), [r]),
                                revBtnAction: n
                            }
                        }(),
                        r = n.getGoodsStatus,
                        i = n.revBtnAction;
                    return (0, a.jsx)("div", {
                        className: Ye().wrap,
                        children: (0, a.jsx)("ul", {
                            children: t && t.filter((function(e) {
                                return "N" !== e.goodsStatus
                            })).map((function(e, t) {
                                var n = r(e.goodsStatus, e.bookingStartDate);
                                return (0, a.jsx)("li", {
                                    children: (0, a.jsx)(Be, (0, Re.Z)((0, p.Z)({
                                        tItem: e
                                    }, n), {
                                        btnIcon: "C" === e.goodsStatus && (0, a.jsx)("a", {
                                            className: Ye().cancel_tooltip,
                                            children: (0, a.jsx)(q.Z, {
                                                src: "".concat((0, x.Z)("urlPrefix") || "", "/images/icon-4-etc-tooltip.png"),
                                                alt: "".concat((0, x.Z)("urlPrefix") || "", "/images/icon-4-etc-tooltip.png"),
                                                layout: "fixed",
                                                defImgRatio: "H",
                                                width: 15,
                                                height: 15
                                            })
                                        }),
                                        revBtnAction: i
                                    }))
                                }, t)
                            }))
                        })
                    })
                },
                qe = n(682),
                ze = n.n(qe),
                Ve = function(e) {
                    var t = e.sportsMasterData;
                    return (0, a.jsx)("div", {
                        className: ze().wrap,
                        style: {
                            backgroundImage: "url('".concat(t.topImageUrl, "')")
                        }
                    })
                },
                Fe = n(7844),
                Ge = n.n(Fe),
                We = n(4924),
                Ke = "Y",
                Je = "NO_MEM_NO",
                Xe = "DI_DUPLICATION",
                Qe = "WITHDRAWAL_MEM_NO",
                $e = "CI_NOT_MATCH",
                et = (pe = {}, (0, We.Z)(pe, Je, "\ub85c\uadf8\uc778\uc744 \ud558\uc2e0 \ud6c4 \uc11c\ube44\uc2a4 \uc774\uc6a9\uc774 \uac00\ub2a5\ud569\ub2c8\ub2e4. \ub85c\uadf8\uc778\ud558\uc2dc\uaca0\uc2b5\ub2c8\uae4c?"), (0, We.Z)(pe, Xe, "\ubcf8\uc778\uc778\uc99d \uc870\ud68c\ub97c \uc2e4\ud328\ud558\uc600\uc2b5\ub2c8\ub2e4.\n\ubcf8\uc778\uc778\uc99d \uc911\ubcf5 \ud68c\uc6d0\uc785\ub2c8\ub2e4."), (0, We.Z)(pe, Qe, "\ubcf8\uc778\uc778\uc99d \uc870\ud68c\ub97c \uc2e4\ud328\ud558\uc600\uc2b5\ub2c8\ub2e4.\n7\uc77c \uc774\ub0b4 \ud0c8\ud1f4 \ud68c\uc6d0\uc73c\ub85c \ubcf8\uc778\uc778\uc99d \uc81c\ud55c\ud569\ub2c8\ub2e4."), (0, We.Z)(pe, $e, "\ubcf8\uc778\uc778\uc99d \uc870\ud68c\ub97c \uc2e4\ud328\ud558\uc600\uc2b5\ub2c8\ub2e4.\n\uc774\ubbf8 \ubcf8\uc778\uc778\uc99d \ub41c \uc544\uc774\ub514\uc785\ub2c8\ub2e4."), (0, We.Z)(pe, "default", "\ubcf8\uc778\uc778\uc99d \uc870\ud68c\ub97c \uc2e4\ud328\ud558\uc600\uc2b5\ub2c8\ub2e4. \uc7a0\uc2dc \ud6c4 \ub2e4\uc2dc \uc2dc\ub3c4\ud574\uc8fc\uc138\uc694."), (0, We.Z)(pe, "info", ["\uc815\ubd80\uc815\ucc45\uc5d0 \ub530\ub77c \ud68c\uc6d0\uac00\uc785 \uc2dc \ubcf8\uc778\uc778\uc99d\uc744 \ubc1b\uc9c0 \uc54a\uace0 \uc788\uc73c\ub098, \uc81c 3\uc790 \ubb34\ub2e8\uc0ac\uc6a9\uc744 \ubc29\uc9c0\ud558\uae30 \uc704\ud574 \ud2f0\ucf13 \uc608\ub9e4 \uc2dc\uc5d0\ub294 \ubcf8\uc778\uc778\uc99d\uc774 \ud544\uc694\ud569\ub2c8\ub2e4.\n\n", "\ube60\ub978 \uc608\ub9e4\ub97c \uc704\ud574 \uc608\ub9e4 \uc804 \ubbf8\ub9ac \ubcf8\uc778\uc778\uc99d\uc744 \uc644\ub8cc\ud574\uc8fc\uc2dc\uae30 \ubc14\ub78d\ub2c8\ub2e4.\n\n", "\ubd80\uc815\uc608\ub9e4\uc5d0 \uc545\uc6a9\ub418\ub294 \uac83\uc744 \ub9c9\uae30 \uc704\ud574 \ub9c8\uc9c0\ub9c9 \ubcf8\uc778\uc778\uc99d\uc77c\ub85c\ubd80\ud130 1\ub144\uac04 \uc720\uc9c0\ub418\uba70, 1\ub144\uc774 \uc9c0\ub098\uba74 \ub2e4\uc2dc \ubcf8\uc778\uc778\uc99d\uc744 \ud574\uc57c \uc608\ub9e4\uc11c\ube44\uc2a4\ub97c \uc774\uc6a9\ud560 \uc218 \uc788\uc2b5\ub2c8\ub2e4."]), pe),
                tt = n(8100),
                nt = n(9534),
                rt = n(4624),
                at = n.n(rt),
                ot = function(e) {
                    var t, n = e.open,
                        r = e.background,
                        i = e.zIndex,
                        s = e.onClose,
                        u = o.useRef(null);
                    return (0, a.jsx)("div", {
                        ref: u,
                        role: "presentation",
                        className: c()(at().backdrop, (0, We.Z)({}, at().show, n)),
                        style: (t = {}, (0, We.Z)(t, "--backdrop-background", r), (0, We.Z)(t, "--backdrop-z-index", i), t),
                        onClick: s
                    })
                },
                it = n(8675),
                st = n.n(it),
                ut = o.forwardRef((function(e, t) {
                    var n, i = e.enable,
                        s = void 0 === i || i,
                        u = e.backDropEnable,
                        l = void 0 === u || u,
                        d = e.className,
                        f = e.open,
                        m = e.onClose,
                        b = e.onCloseEnd,
                        v = (0, nt.Z)(e, ["enable", "backDropEnable", "className", "open", "onClose", "onCloseEnd"]),
                        _ = (0, r.Z)(o.useState(f), 2),
                        h = _[0],
                        x = _[1],
                        g = o.useRef(null),
                        w = o.useCallback((function() {
                            b && b(h)
                        }), [h, b]);
                    return (0, o.useEffect)((function() {
                        s && x(f)
                    }), [s, h, f]), (0, o.useImperativeHandle)(t, (function() {
                        return g.current
                    }), [g]), (0, a.jsxs)(a.Fragment, {
                        children: [l && (0, a.jsx)(ot, (0, p.Z)({
                            open: f,
                            onClose: m
                        }, v)), (0, a.jsx)("div", {
                            ref: g,
                            className: c()(d, st().wrap, (n = {}, (0, We.Z)(n, st().bottomSheet, s), (0, We.Z)(n, st().show, h), n)),
                            onAnimationEnd: w,
                            children: e.children
                        })]
                    })
                }));
            ut.displayName = "BottomSheet";
            var ct = n(8575),
                lt = n.n(ct),
                pt = function(e) {
                    var t = e.children,
                        n = e.open,
                        i = e.onClose,
                        s = (0, k.d)(),
                        u = (0, o.useRef)(null),
                        l = function(e, t) {
                            var n = (0, o.useRef)(null),
                                r = (0, o.useRef)(null),
                                a = (0, o.useRef)(e);
                            a.current = e;
                            var i = (0, o.useRef)(t);
                            i.current = t;
                            var s = (0, o.useCallback)(function() {
                                var e = (0, E.Z)(B().mark((function e(t, o) {
                                    var s, u, c;
                                    return B().wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                if (r.current && r.current.cancel(), s = n.current) {
                                                    e.next = 4;
                                                    break
                                                }
                                                return e.abrupt("return");
                                            case 4:
                                                return u = a.current, c = i.current, e.abrupt("return", new Promise((function(e) {
                                                    requestAnimationFrame((function() {
                                                        s.setAttribute("data-init", ""), r.current = s.animate(Array.isArray(u) ? [u.reduce((function(e, n, r) {
                                                            return (0, Re.Z)((0, p.Z)({}, e), (0, We.Z)({}, n, t[r]))
                                                        }), {}), u.reduce((function(e, t, n) {
                                                            return (0, Re.Z)((0, p.Z)({}, e), (0, We.Z)({}, t, o[n]))
                                                        }), {})] : [(0, We.Z)({}, u, t), (0, We.Z)({}, u, o)], (0, p.Z)({
                                                            duration: 300,
                                                            fill: "forwards",
                                                            easing: "ease-out"
                                                        }, c)), r.current.onfinish = function() {
                                                            var t, n, a = r.current;
                                                            setTimeout((function() {
                                                                s.removeAttribute("data-init"), null === a || void 0 === a || a.cancel()
                                                            }), 300), null === (t = r.current) || void 0 === t || t.commitStyles(), null === (n = r.current) || void 0 === n || n.cancel(), r.current = null, e(!0)
                                                        }, r.current.oncancel = function() {
                                                            r.current = null, e(!1)
                                                        }
                                                    }))
                                                })));
                                            case 7:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e)
                                })));
                                return function(t, n) {
                                    return e.apply(this, arguments)
                                }
                            }(), []);
                            return {
                                animate: s,
                                ref: n
                            }
                        }(["transform", "opacity"]),
                        d = l.ref,
                        f = l.animate,
                        m = (0, r.Z)(o.useState(n), 2),
                        b = m[0],
                        v = m[1];
                    return (0, o.useEffect)((function() {
                        if (u.current) return n && b && setTimeout((function() {
                                document.body.style.overflow = "hidden"
                            })), n || (document.body.style.overflow = ""),
                            function() {
                                document.body.style.overflow = ""
                            }
                    }), [b, n]), (0, o.useEffect)((function() {
                        if (n && v(!0), d.current) return n && b ? s ? void 0 : void f(["scale(1.05)", "0"], ["scale(1)", "1"]).then((function() {
                            var e;
                            null === (e = d.current) || void 0 === e || e.style.removeProperty("transform")
                        })) : void(n || s || f(["scale(1)", "1"], ["scale(1.05)", "0"]).then((function() {
                            v(!1)
                        })))
                    }), [f, b, s, n, d]), n ? (0, a.jsx)("div", {
                        ref: u,
                        className: c()(lt().popupContainer, (0, We.Z)({}, lt().isDimmed, s)),
                        role: "presentation",
                        children: (0, a.jsx)(ut, {
                            enable: s,
                            backDropEnable: !s,
                            ref: d,
                            className: lt().popupBody,
                            open: n,
                            onClose: i,
                            onCloseEnd: function(e) {
                                v(e)
                            },
                            background: "rgba(0, 0, 0, 0.6)",
                            zIndex: "-1",
                            children: (0, a.jsx)("section", {
                                className: lt().content,
                                children: t
                            })
                        })
                    }) : null
                },
                dt = n(1920),
                ft = n.n(dt),
                mt = n(745),
                bt = n(8318),
                vt = n.n(bt),
                _t = {
                    init: !1,
                    values: [],
                    listeners: [],
                    subscribe: function(e) {
                        return _t.listeners.push(e),
                            function() {
                                _t.listeners.splice(_t.listeners.indexOf(e), 1)
                            }
                    },
                    getSnapshot: function() {
                        return _t.values
                    },
                    publish: function() {
                        _t.listeners.forEach((function(e) {
                            return e()
                        }))
                    },
                    addValue: function(e) {
                        _t.values = (0, le.Z)(_t.values).concat([e]), _t.publish()
                    }
                };

            function ht(e) {
                var t = e.message,
                    n = e.index,
                    r = e.timeout,
                    o = e.isMobile;
                return (0, a.jsxs)("div", {
                    className: vt().toast,
                    style: {
                        bottom: "".concat(60 * n + (o ? 132 : 66), "px"),
                        animation: "".concat(vt().slideIn, " 0.5s, ").concat(vt().slideOut, " 0.5s ").concat(r / 1e3, "s"),
                        animationFillMode: "forwards"
                    },
                    children: ["function" === typeof t && t(), "string" === typeof t && t, "object" === typeof t && (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)("img", {
                            src: t.icon,
                            alt: ""
                        }), (0, a.jsx)("span", {
                            children: t.message
                        })]
                    })]
                })
            }
            var xt = function() {
                var e = (0, k.d)(),
                    t = (0, o.useSyncExternalStore)(_t.subscribe, _t.getSnapshot);
                return (0, a.jsx)(a.Fragment, {
                    children: t.sort((function(e, t) {
                        return t.createTime - e.createTime
                    })).map((function(t, n) {
                        var r = t.id,
                            o = t.value,
                            i = t.timeout;
                        return (0, a.jsx)(ht, {
                            index: n,
                            message: o,
                            isMobile: e,
                            timeout: i
                        }, r)
                    }))
                })
            };

            function gt() {
                if (!_t.init) {
                    var e = document.createElement("div");
                    e.id = "toast", document.body.appendChild(e), (0, mt.createRoot)(e).render((0, a.jsx)(xt, {})), _t.init = !0
                }
            }
            var wt = 0;
            var yt = function() {
                    var e = ce().closePopup,
                        t = (0, o.useState)(""),
                        n = t[0],
                        a = t[1],
                        i = (0, k.d)(),
                        s = (0, l.z)(),
                        u = (0, r.Z)((0, C.j)("isCertify", void 0), 1)[0],
                        c = function() {
                            return function(e) {
                                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3e3;
                                gt();
                                var n = {
                                    id: wt++,
                                    value: e,
                                    timeout: t,
                                    createTime: Date.now()
                                };
                                _t.addValue(n), setTimeout((function() {
                                    _t.values = _t.values.filter((function(e) {
                                        return e !== n
                                    })), _t.publish()
                                }), t + 500)
                            }({
                                icon: "/special/images/icon/ic_toast_check.svg",
                                message: "\uc778\uc99d\ubc88\ud638\uac00 \ub9de\uc9c0 \uc54a\uc544\uc694."
                            })
                        },
                        p = (0, o.useCallback)(function() {
                            var t = (0, E.Z)(B().mark((function t(r) {
                                var a, o, l, p, d;
                                return B().wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (n) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.abrupt("return", c());
                                        case 3:
                                            return "/sports-promotions/randomNumber/cert", t.next = 6, (0, K.z3)("/sports-promotions/randomNumber/cert", {
                                                goodsCode: r.goodsCode,
                                                certifyNo: n
                                            });
                                        case 6:
                                            return o = t.sent, l = new j.w, i && l.setSettings({
                                                isMobile: !0
                                            }), t.next = 11, l.privacyCheckNew(u);
                                        case 11:
                                            if (t.sent) {
                                                t.next = 13;
                                                break
                                            }
                                            return t.abrupt("return");
                                        case 13:
                                            if (!(null === (a = o.data) || void 0 === a ? void 0 : a.bizCode)) {
                                                t.next = 23;
                                                break
                                            }
                                            return p = null, t.next = 17, te(r);
                                        case 17:
                                            d = t.sent, i && !s.isTicketApp && (0, Q.bg)() && "N" === d && (p = window.open("", "OneStopPopup")), ae(r, i, p, o.data.bizCode), e(), t.next = 24;
                                            break;
                                        case 23:
                                            return t.abrupt("return", c());
                                        case 24:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })));
                            return function(e) {
                                return t.apply(this, arguments)
                            }
                        }(), [n]);
                    return {
                        randomNumber: n,
                        setRandomNumber: a,
                        onRandomNumberCertAction: p
                    }
                },
                kt = function() {
                    var e, t = ce(),
                        n = t.open,
                        r = t.tItem,
                        i = t.closePopup,
                        s = t.isMobile,
                        u = yt(),
                        l = u.randomNumber,
                        p = u.setRandomNumber,
                        d = u.onRandomNumberCertAction;
                    return (0, o.useEffect)((function() {
                        n && p("")
                    }), [n]), (0, a.jsx)(pt, {
                        className: ft().infoPopup,
                        open: n,
                        onClose: i,
                        children: (0, a.jsxs)("div", {
                            className: c()(ft().wrap, (e = {}, (0, We.Z)(e, ft().mobile, s), (0, We.Z)(e, ft().pc, !s), e)),
                            children: [(0, a.jsxs)("div", {
                                className: ft().head_contents,
                                children: [(0, a.jsx)("button", {
                                    type: "button",
                                    className: c()(ft().close, ft().close_mobile),
                                    onClick: i,
                                    children: (0, a.jsx)("span", {})
                                }), (0, a.jsxs)("h3", {
                                    className: ft().head_title,
                                    children: ["\uc608\ub9e4\uc778\uc99d\uc744 \uc704\ud574 ", (0, a.jsx)("br", {}), " \uc778\uc99d\ubc88\ud638 \uc785\ub825\uc774 \ud544\uc694\ud574\uc694."]
                                }), (0, a.jsx)("span", {
                                    className: ft().head_text,
                                    children: "\uc778\uc99d\ubc88\ud638\uac00 \uc5ec\ub7ec\uac1c\uc77c \uacbd\uc6b0, 1\uac1c\ub9cc \uc785\ub825\ud574\uc8fc\uc138\uc694."
                                })]
                            }), (0, a.jsxs)("div", {
                                className: ft().input_contents,
                                children: [(0, a.jsx)("h4", {
                                    className: ft().input_text,
                                    children: "\uc778\uc99d\ubc88\ud638"
                                }), (0, a.jsx)("input", {
                                    type: "text",
                                    className: ft().input_box,
                                    placeholder: "\uc778\uc99d\ubc88\ud638\ub97c \uc785\ub825\ud574\uc8fc\uc138\uc694",
                                    value: l,
                                    onChange: function(e) {
                                        return p(e.target.value)
                                    }
                                })]
                            }), (0, a.jsx)("button", {
                                className: ft().btn,
                                onClick: function() {
                                    return r && d(r)
                                },
                                children: "\ud655\uc778"
                            })]
                        })
                    })
                },
                jt = s()(Promise.all([n.e(45), n.e(266)]).then(n.bind(n, 6266)), {
                    loadableGenerated: {
                        webpack: function() {
                            return [6266]
                        }
                    },
                    ssr: !1
                }),
                Ct = s()(n.e(694).then(n.bind(n, 7694)), {
                    loadableGenerated: {
                        webpack: function() {
                            return [7694]
                        }
                    },
                    ssr: !1
                }),
                Tt = !0,
                St = function(e) {
                    var t = e.sportsData,
                        n = e.bnrData,
                        i = (0, k.d)(),
                        s = t.master,
                        u = t.tournaments,
                        c = t.tabs,
                        p = t.goods,
                        d = function(e) {
                            var t = (0, o.useState)(!0),
                                n = t[0],
                                a = t[1],
                                i = (0, r.Z)((0, C.j)("isCertify", void 0), 2)[1],
                                s = (0, tt.ZP)("isCertify", (0, E.Z)(B().mark((function e() {
                                    var t, n, r;
                                    return B().wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                if (t = (0, l.ej)("tempinterparkGUEST")) {
                                                    e.next = 3;
                                                    break
                                                }
                                                return e.abrupt("return", !1);
                                            case 3:
                                                return e.next = 5, (0, K.qU)()("/member/certification?memberCode=".concat(encodeURIComponent(t)));
                                            case 5:
                                                if (!("resStatus" in (n = e.sent)) || "200" === n.resStatus) {
                                                    e.next = 8;
                                                    break
                                                }
                                                return e.abrupt("return", !1);
                                            case 8:
                                                return e.abrupt("return", null !== (r = null === n || void 0 === n ? void 0 : n.certified) && void 0 !== r && r);
                                            case 10:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e)
                                }))), {
                                    dedupingInterval: 1e4,
                                    revalidateOnFocus: !1,
                                    revalidateOnReconnect: !1
                                }),
                                u = s.data;
                            (0, o.useEffect)((function() {
                                void 0 !== u && i(u)
                            }), [u]);
                            var c = (0, o.useCallback)((function() {
                                (0, Q.bg)() && (u || void 0 === u || alert(et.info.join("")))
                            }), [u]);
                            return (0, o.useEffect)((function() {
                                var t = (0, l.ej)("sportsPromotionInactive");
                                (null === t || void 0 === t ? void 0 : t.split(",").includes(e)) ? a(!1): a(!0)
                            }), [e]), {
                                isPopup: n,
                                isCertifyPopup: c
                            }
                        }(String(s.seq)),
                        f = d.isPopup,
                        m = d.isCertifyPopup,
                        b = (0, r.Z)((0, C.j)("isCertify", void 0), 1)[0];
                    return (0, o.useEffect)((function() {
                        if (void 0 !== b) {
                            var e = setTimeout((function() {
                                m()
                            }), 800);
                            return function() {
                                clearTimeout(e)
                            }
                        }
                    }), [b, m]), (0, o.useEffect)((function() {
                        var e = (0, l.z)();
                        return e.isTicketApp && i && (window.totalCertifyResult = function(e) {
                                e === Ke && window.location.reload(), e && et[e] && alert(et[e] || et.default)
                            }),
                            function() {
                                e.isTicketApp && i && (window.totalCertifyResult = void 0)
                            }
                    }), [i]), (0, a.jsx)(He.Z, {
                        title: s.title,
                        children: (0, a.jsxs)("div", {
                            className: Ge().wrap,
                            children: ["TL001" === s.kindCode && (0, a.jsx)(g, {
                                sportsMasterData: s,
                                sportsTournamentsData: u
                            }), "TL002" === s.kindCode && (0, a.jsx)(Ve, {
                                sportsMasterData: s
                            }), (0, a.jsxs)("div", {
                                className: Ge().inner_wrap,
                                children: [(s.isUsedCaptchaInfo || s.isMobileTicket || s.isUsedCertify) && (0, a.jsx)(D, {
                                    sportsMasterData: s
                                }), (0, a.jsx)(I, {
                                    bannerData: n,
                                    subGroupOptions: "TOP"
                                }), "TL001" === s.kindCode && (0, a.jsx)(ve, {
                                    sportsGoodsData: p,
                                    sportsTournamentsData: u
                                }), "TL002" === s.kindCode && (0, a.jsx)(Ue, {
                                    sportsGoodsData: p
                                }), (0, a.jsx)(I, {
                                    bannerData: n,
                                    subGroupOptions: "BOTTOM"
                                }), (0, a.jsx)(De, {
                                    sportsTabsData: c
                                })]
                            }), (0, a.jsx)(Ae, {
                                isCaptchaFix: s.isCaptchaInfoFix
                            }), (0, a.jsx)(kt, {}), f && (0, a.jsx)(o.Suspense, {
                                children: (0, a.jsx)(jt, {})
                            }), (0, a.jsx)(Ct, {})]
                        })
                    })
                }
        },
        4624: function(e) {
            e.exports = {
                backdrop: "BackDrop_backdrop__huPD4",
                show: "BackDrop_show__Oc3wo",
                fadeIn: "BackDrop_fadeIn__1Nhl_",
                fadeOut: "BackDrop_fadeOut__RR8Tl"
            }
        },
        8675: function(e) {
            e.exports = {
                bottomSheet: "BottomSheet_bottomSheet__zkuPh",
                slideIn: "BottomSheet_slideIn__QUGTS",
                slideOut: "BottomSheet_slideOut__n8wrA"
            }
        },
        7862: function(e) {
            e.exports = {
                btn: "flat-button_btn__nLKZo",
                sub_text: "flat-button_sub_text__idNMw",
                bg: "flat-button_bg__XOZdR",
                border: "flat-button_border__X_Huw",
                disabled: "flat-button_disabled__okRlQ"
            }
        },
        6598: function(e) {
            e.exports = {
                wrap: "layer-popup_wrap__pTcqx",
                cont: "layer-popup_cont__8feWZ",
                blind: "layer-popup_blind__qYeh4",
                close: "layer-popup_close__hGFj5",
                close_pc: "layer-popup_close_pc__0eVp3",
                close_mobile: "layer-popup_close_mobile__DPyns",
                pc: "layer-popup_pc__dlt6l",
                mobile: "layer-popup_mobile__qSbr_",
                swiper: "layer-popup_swiper__xPj27",
                pagination: "layer-popup_pagination__7y3_D",
                active: "layer-popup_active__PxUf6",
                swiper_prev: "layer-popup_swiper_prev__i030x",
                swiper_next: "layer-popup_swiper_next__2JNZT",
                swiper_disabled: "layer-popup_swiper_disabled__VHSm6"
            }
        },
        8575: function(e) {
            e.exports = {
                popupContainer: "modal-popup_popupContainer__LpcVH",
                isDimmed: "modal-popup_isDimmed__7dXFm",
                popupBody: "modal-popup_popupBody__2Z4Gf",
                header: "modal-popup_header___fWO_",
                content: "modal-popup_content__QKEAZ"
            }
        },
        2318: function(e) {
            e.exports = {
                wrap: "bottom-tab_wrap__QjKPU",
                content_tab: "bottom-tab_content_tab__KMHt5",
                content_block: "bottom-tab_content_block__JGETP"
            }
        },
        3768: function(e) {
            e.exports = {
                wrap: "league-item_wrap__bjFHR",
                block1: "league-item_block1__m7ojE",
                date_time: "league-item_date_time__QznRI",
                block2: "league-item_block2__jwPaC",
                block3: "league-item_block3__81J56"
            }
        },
        7335: function(e) {
            e.exports = {
                wrap: "league-list_wrap__d8cLj",
                cancel_tooltip: "league-list_cancel_tooltip__9Kxq6"
            }
        },
        6905: function(e) {
            e.exports = {
                wrap: "md-banner_wrap__LdJC_",
                skeleton: "md-banner_skeleton__MgfPt",
                shine: "md-banner_shine__EKZk0"
            }
        },
        1920: function(e) {
            e.exports = {
                pc: "random-number-auth-popup_pc__y_Cdf",
                mobile: "random-number-auth-popup_mobile__7RvgX",
                wrap: "random-number-auth-popup_wrap__4ud7m",
                head_contents: "random-number-auth-popup_head_contents__IZ8im",
                head_title: "random-number-auth-popup_head_title__nlaLw",
                head_text: "random-number-auth-popup_head_text__rYbo6",
                input_contents: "random-number-auth-popup_input_contents__hNX4r",
                input_text: "random-number-auth-popup_input_text__gksDI",
                input_box: "random-number-auth-popup_input_box__9H_Qq",
                btn: "random-number-auth-popup_btn__7sdWa",
                border: "random-number-auth-popup_border__mH2LS",
                disabled: "random-number-auth-popup_disabled___XRvp",
                close: "random-number-auth-popup_close__GkDRR"
            }
        },
        682: function(e) {
            e.exports = {
                wrap: "top-league_wrap__bhdii"
            }
        },
        6518: function(e) {
            e.exports = {
                wrap: "top-tab_wrap__qLzk7"
            }
        },
        5672: function(e) {
            e.exports = {
                wrap: "top-tournament_wrap__qfBfu",
                main_img_title: "top-tournament_main_img_title__83owH",
                team_wrap: "top-tournament_team_wrap__pTgvn",
                logo: "top-tournament_logo__tB9jJ",
                second_logo: "top-tournament_second_logo__xuOHT",
                vs: "top-tournament_vs__PHTYd",
                vsActive: "top-tournament_vsActive__2JAVO"
            }
        },
        1159: function(e) {
            e.exports = {
                wrap: "tournament-item_wrap__ytvfE",
                block1: "tournament-item_block1__I75FF",
                tournament_count: "tournament-item_tournament_count___jeoV",
                date_time: "tournament-item_date_time__PCNaF",
                block2: "tournament-item_block2__nhQf6"
            }
        },
        6761: function(e) {
            e.exports = {
                wrap: "tournament-list_wrap__ldlRV",
                cancel_tooltip: "tournament-list_cancel_tooltip__abPLY"
            }
        },
        458: function(e) {
            e.exports = {
                wrap: "tab-content_wrap__IITJi",
                active: "tab-content_active__9fzOC",
                item: "tab-content_item__k8DaI"
            }
        },
        8318: function(e) {
            e.exports = {
                toast: "toast_toast__UJGJ_",
                slideIn: "toast_slideIn___RUro",
                slideOut: "toast_slideOut__vi5ot"
            }
        },
        7844: function(e) {
            e.exports = {
                wrap: "promotion_wrap__JAnug",
                inner_wrap: "promotion_inner_wrap__EmPLi"
            }
        }
    },
    function(e) {
        e.O(0, [678, 885, 935, 852, 494, 428, 254, 554, 219, 541, 774, 888, 179], (function() {
            return t = 8368, e(e.s = t);
            var t
        }));
        var t = e.O();
        _N_E = t
    }
]);