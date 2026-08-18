import {
    r as m,
    A as ee,
    T as K,
    C as L,
    H as q,
    I as E,
    O as h,
    J as b,
    M as $e,
    N as Qe,
    ao as M,
    P as a,
    K as e,
    Q as r,
    R as y,
    au as z,
    $ as Ve,
    az as he,
    aw as D,
    an as U,
    aE as de,
    aA as N,
    v as A,
    Y as et,
    at as J,
    ay as Q,
    ax as G,
    W,
    aB as pe,
    aC as ve,
    a0 as Se,
    D as me,
    G as we,
    b2 as tt,
    aZ as Ne,
    F as Be,
    aJ as st,
    n as at
} from "./common.modules-6e40a8be.js";
import {
    G as De,
    y as Ue,
    bv as Ee,
    bw as ot,
    g as ye,
    bx as nt,
    by as rt,
    bz as lt,
    bA as it,
    N as ge,
    b as Ce,
    _ as j,
    a3 as te,
    J as ut,
    a1 as be,
    A as re,
    bB as ct,
    bC as Ae,
    bD as qe,
    a4 as Me,
    bE as ze,
    bF as je,
    bG as dt,
    bH as pt,
    n as vt
} from "./page-activity-ActivityDetail-dd640e64.js";
import {
    D as He
} from "./page-activity-Championship-a8f79f5a.js";
import {
    D as mt
} from "./page-activity-PointMall-84c711f5.js";
const Le = m(!1);

function Oe() {
    const {
        locale: g
    } = ee(), k = De(), u = K();
    async function t(p, n) {
        nt(p), g.value = p, k.updateLanguage(p), await rt(p), lt().upUserLanguage(), it(ge.global.t), localStorage.setItem("needUpd", "1"), n === 1 ? c() : Le.value = !1
    }
    const c = () => {
            u.back()
        },
        s = L(() => {
            let p = 0;
            const n = Ue().getLanguage,
                d = [];
            if (n) {
                const _ = n == null ? void 0 : n.replace("th", "tha").split("|");
                _ == null || _.forEach(i => {
                    Ee.forEach(f => {
                        (i.toLowerCase().indexOf(f.key.toLowerCase()) !== -1 || f.key.toLowerCase().indexOf(i.toLowerCase()) !== -1) && (d.push(f), p++)
                    })
                })
            }
            return k.getLanguage || k.updateLanguage(ot()), p == 0 ? Ee : d
        });
    return {
        onClick: t,
        languagesList: s,
        getIcons: ye,
        locale: g,
        goBack: c,
        getLangName: p => {
            const n = s.value.find(d => d.key === p);
            return (n == null ? void 0 : n.key.toLocaleUpperCase()) || ""
        },
        show: Le
    }
}
const gt = ["onClick"],
    _t = {
        class: "item-title"
    },
    ft = ["src"],
    ht = {
        key: 0
    },
    wt = {
        key: 1
    },
    yt = q({
        __name: "index",
        props: {
            type: {
                type: Number,
                default: 1
            }
        },
        setup(g) {
            const {
                onClick: k,
                languagesList: u,
                locale: t
            } = Oe();
            return (c, s) => {
                const o = E("van-radio"),
                    p = E("van-radio-group");
                return h(), b("div", {
                    class: M(g.type === 2 ? "list info" : "list")
                }, [(h(!0), b($e, null, Qe(a(u), (n, d) => (h(), b("div", {
                    class: M(["item ar-1px-b", n.key == a(t) ? "checked" : ""]),
                    key: d,
                    onClick: _ => a(k)(n.key, g.type)
                }, [e("div", _t, [e("img", {
                    src: a(Ce)("languages", n.key)
                }, null, 8, ft), g.type === 2 ? (h(), b("span", ht, r(n.key.toLocaleUpperCase()), 1)) : (h(), b("span", wt, r(n.name), 1))]), y(p, {
                    modelValue: a(t),
                    "onUpdate:modelValue": s[0] || (s[0] = _ => Ve(t) ? t.value = _ : null)
                }, {
                    default: z(() => [y(o, {
                        name: n.key
                    }, null, 8, ["name"])]),
                    _: 2
                }, 1032, ["modelValue"])], 10, gt))), 128))], 2)
            }
        }
    });
const bt = j(yt, [
        ["__scopeId", "data-v-29e221c4"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Main/LanguageList/index.vue"]
    ]),
    kt = {
        class: "img"
    },
    $t = {
        class: "languageName"
    },
    St = q({
        __name: "LangPopup",
        setup(g) {
            const {
                getLangName: k,
                locale: u,
                show: t
            } = Oe(), c = Ue(), s = L(() => c.getLoginChangeLanguage == "1");
            return (o, p) => {
                const n = E("van-popup"),
                    d = he("lazy");
                return h(), b("div", null, [s.value ? (h(), b("div", {
                    key: 0,
                    class: "right",
                    onClick: p[0] || (p[0] = _ => t.value = !0)
                }, [D(e("img", kt, null, 512), [
                    [d, a(Ce)("languages", a(u))]
                ]), e("span", $t, r(a(k)(a(u))), 1)])) : U("v-if", !0), y(n, {
                    show: a(t),
                    "onUpdate:show": p[1] || (p[1] = _ => Ve(t) ? t.value = _ : null),
                    class: "popup",
                    position: "bottom",
                    teleport: "body"
                }, {
                    default: z(() => [y(bt, {
                        type: 2
                    })]),
                    _: 1
                }, 8, ["show"])])
            }
        }
    });
const Ct = j(St, [
        ["__scopeId", "data-v-8610bd15"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Login/LangPopup.vue"]
    ]),
    It = {
        class: "popups"
    },
    Pt = {
        class: "popup-content"
    },
    Tt = {
        class: "tit"
    },
    Ft = {
        class: "con"
    },
    Rt = {
        class: "info"
    },
    xt = {
        class: "txt"
    },
    Et = {
        class: "txt"
    },
    Lt = {
        class: "box"
    },
    Vt = ["placeholder"],
    Nt = {
        class: "lab"
    },
    Bt = {
        class: "popup-foot"
    },
    Dt = q({
        __name: "index",
        props: {
            showPopup: {
                type: Boolean,
                default: m(!1)
            }
        },
        emits: ["update:showPopup", "onConfirm", "onBack"],
        setup(g, {
            emit: k
        }) {
            const u = g,
                t = K(),
                {
                    t: c
                } = ee(),
                s = L({
                    get() {
                        return u.showPopup || !1
                    },
                    set(_) {
                        k("update:showPopup", _)
                    }
                }),
                o = m(""),
                p = () => {
                    if (!o.value) return A(c("googleKey"));
                    k("onConfirm", o.value.toString())
                },
                n = () => {
                    o.value = "", k("onBack")
                };

            function d() {
                t.push({
                    name: "CustomerService"
                })
            }
            return (_, i) => {
                const f = E("van-icon"),
                    C = E("van-popup"),
                    l = he("throttle-click"),
                    S = he("lazy");
                return h(), b("div", It, [y(C, {
                    show: s.value,
                    "onUpdate:show": i[1] || (i[1] = F => s.value = F),
                    position: "center",
                    round: "",
                    class: "popup",
                    "close-on-click-overlay": !1
                }, {
                    default: z(() => [e("div", Pt, [e("div", Tt, r(a(c)("googleVerification")), 1), e("div", Ft, [e("div", Rt, [e("p", xt, r(a(c)("googleTip5")), 1), e("p", Et, r(a(c)("googleTip6")), 1)]), e("div", Lt, [D(e("input", {
                        class: "input",
                        type: "text",
                        "onUpdate:modelValue": i[0] || (i[0] = F => o.value = F),
                        maxlength: "6",
                        oninput: "value=value.replace(/\\D/g,'')",
                        placeholder: a(c)("PgoogleVerification")
                    }, null, 8, Vt), [
                        [de, o.value]
                    ]), e("p", Nt, [y(f, {
                        class: "icon",
                        name: "warning-o"
                    }), N(r(a(c)("PVerificationCode")) + " ", 1), e("span", {
                        onClick: d
                    }, r(a(c)("contactServicer")), 1)])]), e("div", Bt, [D((h(), b("div", null, [N(r(a(c)("confirm")), 1)])), [
                        [l, {
                            handler: p,
                            wait: 1e3
                        }]
                    ]), e("div", {
                        onClick: n
                    }, r(a(c)("withdrawDialogDesc6")), 1)])]), D(e("img", {
                        class: "close",
                        onClick: n
                    }, null, 512), [
                        [S, a(Ce)("main", "close")]
                    ])])]),
                    _: 1
                }, 8, ["show"])])
            }
        }
    });
const Ze = j(Dt, [
        ["__scopeId", "data-v-96e240c3"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Main/VerifyPopup/index.vue"]
    ]),
    se = g => (pe("data-v-869b9ee0"), g = g(), ve(), g),
    Ut = ["src"],
    At = ["src"],
    qt = {
        key: 1,
        class: "captcha_message"
    },
    Mt = {
        class: "captcha_message__icon"
    },
    zt = {
        key: 0,
        height: "28",
        viewBox: "0 0 28 28",
        width: "28",
        xmlns: "http://www.w3.org/2000/svg"
    },
    jt = se(() => e("g", {
        fill: "none",
        "fill-rule": "evenodd",
        stroke: "#fff",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "1.5"
    }, [e("path", {
        d: "M22.776 4.073A13.2 13.2 0 0 0 14 .75C6.682.75.75 6.682.75 14S6.682 27.25 14 27.25 27.25 21.318 27.25 14c0-.284-.009-.566-.027-.845"
    }), e("path", {
        d: "M7 12.5l7 7 13-13"
    })], -1)),
    Ht = [jt],
    Ot = {
        key: 1,
        height: "28",
        viewBox: "0 0 28 28",
        width: "28",
        xmlns: "http://www.w3.org/2000/svg"
    },
    Zt = se(() => e("g", {
        fill: "none",
        "fill-rule": "evenodd",
        stroke: "#fff",
        "stroke-width": "1.5"
    }, [e("circle", {
        cx: "14",
        cy: "14",
        r: "13.25"
    }), e("path", {
        d: "M8.75 8.75l10.5 10.5M19.25 8.75l-10.5 10.5",
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
    })], -1)),
    Wt = [Zt],
    Gt = {
        class: "captcha_message__text"
    },
    Xt = {
        key: 2,
        class: "captcha_message loadding"
    },
    Yt = se(() => e("div", {
        class: "captcha_message__icon captcha_message__icon--loadding"
    }, null, -1)),
    Jt = {
        class: "captcha_message__text"
    },
    Kt = {
        key: 3,
        class: "captcha_message"
    },
    Qt = se(() => e("div", {
        class: "captcha_message__icon captcha_message__icon--loadding"
    }, null, -1)),
    es = se(() => e("div", {
        class: "captcha_message__text"
    }, null, -1)),
    ts = [Qt, es],
    ss = se(() => e("path", {
        d: "M500.864 545.728a47.744 47.744 0 0 0 6.72-48.896 24.704 24.704 0 0 0-4.48-8.384L240.256 193.088a34.24 34.24 0 0 0-28.608-17.408 34.24 34.24 0 0 0-25.856 12.864 46.592 46.592 0 0 0 0 59.52l238.08 264.512-238.08 264.512a46.592 46.592 0 0 0-1.088 59.52 32 32 0 0 0 50.56 0l265.6-290.88z",
        "p-id": "820"
    }, null, -1)),
    as = se(() => e("path", {
        d: "M523.84 248.064l236.992 264.512-238.08 264.512a46.592 46.592 0 0 0 0 59.52 32 32 0 0 0 50.56 0l265.6-292.608a47.744 47.744 0 0 0 6.72-48.832 24.704 24.704 0 0 0-4.48-8.448L578.304 191.36a34.24 34.24 0 0 0-55.552-2.816 46.592 46.592 0 0 0 1.088 59.52z",
        "p-id": "821"
    }, null, -1)),
    os = [ss, as],
    ns = {
        key: 0,
        class: "captcha__actions"
    },
    rs = ["fill"],
    ls = se(() => e("path", {
        d: "M10,4 C12.0559549,4 13.9131832,5.04358655 15.0015086,6.68322231 L15,5.5 C15,5.22385763 15.2238576,5 15.5,5 C15.7761424,5 16,5.22385763 16,5.5 L16,8.5 C16,8.77614237 15.7761424,9 15.5,9 L12.5,9 C12.2238576,9 12,8.77614237 12,8.5 C12,8.22385763 12.2238576,8 12.5,8 L14.5842317,8.00000341 C13.7999308,6.20218044 12.0143541,5 10,5 C7.23857625,5 5,7.23857625 5,10 C5,12.7614237 7.23857625,15 10,15 C11.749756,15 13.3431487,14.0944653 14.2500463,12.6352662 C14.3958113,12.4007302 14.7041063,12.328767 14.9386423,12.4745321 C15.1731784,12.6202971 15.2451415,12.9285921 15.0993765,13.1631281 C14.0118542,14.9129524 12.0990688,16 10,16 C6.6862915,16 4,13.3137085 4,10 C4,6.6862915 6.6862915,4 10,4 Z",
        "fill-rule": "nonzero"
    }, null, -1)),
    is = [ls],
    us = q({
        __name: "SlideCaptcha",
        props: {
            width: {
                type: Number,
                default: 340
            },
            height: {
                type: Number,
                default: 212
            },
            barHeight: {
                type: Number,
                default: 40
            },
            handlerIconWidth: {
                type: Number,
                default: 16
            },
            handlerIconHeigth: {
                type: Number,
                default: 16
            },
            background: {
                type: String,
                default: "#eee"
            },
            circle: {
                type: Boolean,
                default: !1
            },
            radius: {
                type: String,
                default: "4px"
            },
            text: {
                type: String,
                default: ""
            },
            progressBarBg: {
                type: String,
                default: "#76c61d"
            },
            successTip: {
                type: String,
                default: "Verification passed, over 80% of users."
            },
            failTip: {
                type: String,
                default: "Verification failed, drag the slider to correctly merge the floating image."
            },
            showRefresh: {
                type: Boolean,
                default: !1
            },
            refreshColor: {
                type: String,
                default: "#505050"
            }
        },
        emits: ["finish", "refresh"],
        setup(g, {
            expose: k,
            emit: u
        }) {
            const t = g,
                c = m(!1),
                s = m(!1),
                o = m(0),
                p = m(0),
                n = m(!1),
                d = m(!1),
                _ = m(!1),
                i = m([]),
                f = m(void 0),
                C = m(!1),
                l = m(!1),
                S = m(!1),
                F = m(""),
                P = m(""),
                V = m(!1),
                $ = L(() => ({
                    width: t.width + "px",
                    height: t.height + "px",
                    position: "relative",
                    overflow: "hidden"
                })),
                x = L(() => ({
                    width: t.width + "px"
                })),
                R = L(() => ({
                    width: t.width + "px",
                    height: t.barHeight + "px",
                    lineHeight: t.barHeight + "px",
                    background: t.background,
                    borderRadius: t.circle ? t.barHeight / 2 + "px" : t.radius
                })),
                Z = L(() => ({
                    background: t.progressBarBg,
                    height: t.barHeight + "px",
                    borderRadius: t.circle ? t.barHeight / 2 + "px 0 0 " + t.barHeight / 2 + "px" : t.radius
                })),
                ie = L(() => ({
                    height: t.barHeight + "px",
                    width: t.width + "px"
                })),
                ue = L(() => ({
                    width: t.barHeight + "px",
                    height: t.barHeight - 2 + "px"
                })),
                oe = L(() => ({
                    width: t.handlerIconWidth + "px",
                    height: t.handlerIconHeigth + "px"
                })),
                ae = L(() => t.refreshColor),
                w = L(() => ({
                    color: t.refreshColor
                })),
                I = m(),
                O = m(),
                X = m(),
                v = m(),
                T = m(),
                ne = () => {
                    c.value = !0, W(() => {
                        Fe(), Ye()
                    }), S.value = !0
                },
                ce = (B, Y) => {
                    S.value = !1, F.value = B, P.value = Y
                },
                H = () => {
                    l.value = !0
                },
                Ge = B => {
                    B.value = B, l.value = !1, C.value = !0
                },
                Fe = () => {
                    o.value = 0, p.value = 0, i.value = [], s.value = !1, _.value = !1, S.value = !1, l.value = !1, C.value = !1, V.value = !1, O && (O.value.style.width = 0), v && (v.value.style.left = 0), T && (T.value.style.left = 0)
                },
                Re = () => {
                    window.removeEventListener("touchmove", _e), window.removeEventListener("touchend", fe), window.removeEventListener("mousemove", _e), window.removeEventListener("mouseup", fe)
                },
                xe = B => {
                    !V.value && F.value && P.value && !_.value && (window.addEventListener("touchmove", _e), window.addEventListener("touchend", fe), window.addEventListener("mousemove", _e), window.addEventListener("mouseup", fe), s.value = !0, f.value = new Date, o.value = B.pageX || B.touches[0].pageX, p.value = B.pageY || B.touches[0].pageY)
                },
                _e = B => {
                    if (s.value && !V.value && F.value && P.value && !_.value) {
                        const Y = (B.pageX || B.touches[0].pageX) - o.value,
                            ke = (B.pageY || B.touches[0].pageY) - p.value;
                        T.value.style.left = Y + "px", O.value.style.width = Y + t.barHeight / 2 + "px", v.value.style.left = Y + "px", i.value.push({
                            x: Math.round(Y),
                            y: Math.round(ke),
                            t: new Date().getTime() - f.value.getTime()
                        })
                    }
                },
                fe = () => {
                    s.value && !V.value && F.value && P.value && !_.value && (s.value = !1, _.value = !0, Re(), u("finish", {
                        backgroundImageWidth: X.value.offsetWidth,
                        backgroundImageHeight: X.value.offsetHeight,
                        sliderImageWidth: v.value.offsetWidth,
                        sliderImageHeight: v.value.offsetHeight,
                        startTime: f.value,
                        endTime: new Date,
                        tracks: i.value
                    }))
                },
                Xe = B => {
                    c.value = B
                },
                Ye = () => {
                    I.value.style.setProperty("--textColor", "#333"), I.value.style.setProperty("--width", Math.floor(t.width / 2) + "px"), I.value.style.setProperty("--pwidth", -Math.floor(t.width / 2) + "px")
                },
                Je = () => {
                    Fe(), u("refresh")
                };
            return k({
                startRequestVerify: H,
                endRequestVerify: Ge,
                startRequestGenerate: ne,
                endRequestGenerate: ce,
                setShowHiden: Xe
            }), et(() => {
                Re()
            }), (B, Y) => {
                const ke = E("van-popup");
                return h(), J(ke, {
                    show: c.value,
                    "onUpdate:show": Y[0] || (Y[0] = Ke => c.value = Ke),
                    teleport: "body"
                }, {
                    default: z(() => [e("div", {
                        class: "captcha",
                        style: Q(x.value)
                    }, [e("div", {
                        class: "captcha__main",
                        style: Q($.value)
                    }, [F.value ? (h(), b("img", {
                        key: 0,
                        ref_key: "backgroundRef",
                        ref: X,
                        alt: "background",
                        class: "captcha_background",
                        src: F.value
                    }, null, 8, Ut)) : U("v-if", !0), D(e("img", {
                        ref_key: "sliderRef",
                        ref: v,
                        alt: "slider",
                        class: M(["captcha_slider", {
                            goFirst: n.value,
                            goKeep: d.value
                        }]),
                        src: P.value
                    }, null, 10, At), [
                        [G, P.value]
                    ]), C.value ? (h(), b("div", qt, [e("div", Mt, [V.value ? (h(), b("svg", zt, Ht)) : (h(), b("svg", Ot, Wt))]), e("div", Gt, r(V.value ? g.successTip : g.failTip), 1)])) : U("v-if", !0), S.value ? (h(), b("div", Xt, [Yt, e("div", Jt, r(B.$t("loading")) + "...", 1)])) : U("v-if", !0), l.value ? (h(), b("div", Kt, ts)) : U("v-if", !0)], 4), e("div", {
                        ref_key: "dragVerifyRef",
                        ref: I,
                        class: "captcha__bar",
                        style: Q(R.value)
                    }, [e("div", {
                        ref_key: "progressBarRef",
                        ref: O,
                        class: M(["captcha_progress_bar", {
                            goFirst2: n.value
                        }]),
                        style: Q(Z.value)
                    }, null, 6), e("div", {
                        class: "captcha_progress_bar__text",
                        style: Q(ie.value)
                    }, r(B.$t("slideCaptchaText")), 5), e("div", {
                        ref_key: "handlerRef",
                        ref: T,
                        class: M(["captcha_handler", {
                            goFirst: n.value
                        }]),
                        style: Q(ue.value),
                        onMousedown: xe,
                        onTouchstart: xe
                    }, [(h(), b("svg", {
                        "p-id": "819",
                        style: Q(oe.value),
                        version: "1.1",
                        viewBox: "0 0 1024 1024",
                        xmlns: "http://www.w3.org/2000/svg"
                    }, os, 4))], 38)], 4), g.showRefresh ? (h(), b("div", ns, [e("a", {
                        class: "captcha__action",
                        style: Q(w.value),
                        onClick: Je
                    }, [(h(), b("svg", {
                        fill: ae.value,
                        height: "20px",
                        version: "1.1",
                        viewBox: "0 0 20 20",
                        width: "20px",
                        xmlns: "http://www.w3.org/2000/svg"
                    }, is, 8, rs)), U(' <span class="captcha__action__text">刷新</span> ')], 4)])) : U("v-if", !0)], 4)]),
                    _: 1
                }, 8, ["show"])
            }
        }
    });
const We = j(us, [
        ["__scopeId", "data-v-869b9ee0"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Login/SlideCaptcha.vue"]
    ]),
    cs = {
        class: "verifyInput__container"
    },
    ds = {
        class: "verifyInput__container-label"
    },
    ps = {
        key: 0
    },
    vs = {
        key: 1
    },
    ms = {
        class: "verifyInput__container-input"
    },
    gs = ["placeholder"],
    _s = {
        key: 0
    },
    fs = {
        key: 1
    },
    hs = {
        class: "verifyInput__container-tip"
    },
    ws = q({
        __name: "VerifyInput",
        props: {
            value: {
                type: String,
                required: !1
            },
            typeP: {
                type: String,
                required: !1
            },
            isShowVerifyT: {
                type: Boolean,
                required: !1
            },
            placeholder: {
                type: String,
                required: !1,
                default: ge.global.t("registerTip1")
            },
            sendFunc: {
                type: Function,
                required: !1
            },
            number: {
                type: String,
                required: !1
            },
            numberType: {
                type: String,
                required: !1,
                default: ""
            },
            showVerify: {
                type: Boolean,
                required: !1,
                default: !0
            },
            email: {
                type: String,
                required: !1
            },
            loginType: {
                type: String,
                required: !1
            },
            isTip: {
                type: Boolean,
                required: !1,
                default: !0
            }
        },
        emits: ["update:value"],
        setup(g, {
            emit: k
        }) {
            const u = g,
                {
                    t
                } = ee(),
                c = te(),
                o = De().getUserInfo,
                p = K(),
                n = L({
                    get() {
                        return u.value || ""
                    },
                    set(l) {
                        k("update:value", l)
                    }
                }),
                d = m(!0);
            async function _() {
                var S;
                if (d.value && (d.value = !u.isTip), c.countDown > 0) return;
                if (p.currentRoute.value.name === "rpwd" || p.currentRoute.value.name === "register" || p.currentRoute.value.name === "SettingC-UpdatePhone" && !u.isShowVerifyT) {
                    if (!((S = u.number) != null && S.trim())) return A({
                        message: t("telUndetected"),
                        wordBreak: "break-word"
                    });
                    const F = (u.number.trim() + u.numberType.trim()).length;
                    if (F < 10 || F > 14) return A({
                        message: t("wrongTel"),
                        wordBreak: "break-word"
                    })
                } else if (!localStorage.getItem("numberType") && localStorage.getItem("number")) return A({
                    message: t("telUndetected"),
                    wordBreak: "break-word"
                });
                !u.sendFunc || await u.sendFunc() === -1 || c.sendCode()
            }
            const i = L(() => {
                    var l;
                    return u.number ? u.numberType + u.number : ((l = o == null ? void 0 : o.verifyMethods) == null ? void 0 : l.mobile) || localStorage.getItem("numberType") + localStorage.getItem("number")
                }),
                f = l => {
                    const S = l.target;
                    S.value = S.value.replace(/\s+/g, ""), S.value = S.value.replace(/[^\d]/g, "")
                };

            function C() {
                p.push({
                    name: "CustomerService"
                })
            }
            return (l, S) => {
                const F = E("svg-icon"),
                    P = E("van-icon");
                return D((h(), b("div", cs, [D(e("div", ds, [y(F, {
                    name: "verify"
                }), l.typeP === "updatePhone" || l.typeP === "lock" ? (h(), b("span", ps, r(l.$t("sendVerifyCodeTo")) + " " + r(a(ut)(i.value)), 1)) : (h(), b("span", vs, r(l.$t("verifyCode")), 1))], 512), [
                    [G, !(l.isShowVerifyT === !1 && l.typeP === "updatePhone")]
                ]), e("div", ms, [D(e("input", {
                    type: "text",
                    "onUpdate:modelValue": S[0] || (S[0] = V => n.value = V),
                    placeholder: l.$t("phEnterVerificationCode"),
                    maxlength: "6",
                    onInput: f
                }, null, 40, gs), [
                    [de, n.value]
                ]), e("button", {
                    onClick: _,
                    class: M({
                        inActive: a(c).countDown > 0
                    })
                }, [a(c).countDown === 0 ? (h(), b("span", _s, r(l.$t("send")), 1)) : (h(), b("span", fs, r(a(c).countDown) + "S ", 1))], 2)]), D(e("div", hs, [y(P, {
                    name: "warning-o"
                }), e("span", null, r(l.$t("codeUnreceived")) + "?", 1), e("span", {
                    onClick: S[1] || (S[1] = V => C())
                }, r(l.$t("contactServicer")), 1)], 512), [
                    [G, !d.value]
                ])], 512)), [
                    [G, l.showVerify]
                ])
            }
        }
    });
const ys = j(ws, [
        ["__scopeId", "data-v-c17848a2"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Login/VerifyInput.vue"]
    ]),
    bs = {
        class: "passwordInput__container"
    },
    ks = {
        class: "passwordInput__container-label"
    },
    $s = {
        class: "passwordInput__container-input"
    },
    Ss = ["type", "placeholder", "maxlength", "value"],
    Cs = ["src"],
    Is = q({
        __name: "PasswordInput",
        props: {
            value: {
                type: String,
                required: !1
            },
            maxlength: {
                type: Number,
                required: !1,
                default: 15
            },
            label: {
                type: String,
                required: !0
            }
        },
        emits: ["update:value"],
        setup(g, {
            emit: k
        }) {
            const u = g,
                t = ge.global.t,
                c = m(),
                s = m(""),
                o = m(!1);
            Se(s, $ => {
                k("update:value", $)
            }, {
                flush: "post"
            });
            const p = $ => {
                    if (o.value) return;
                    let x = _();
                    const R = $.target;
                    R.value = R.value.replace(/\s+/g, "");
                    const Z = /[\u4e00-\u9fa5]/g;
                    R.value = R.value.replace(Z, ""), i(x, R.value), f(R.value), C(x)
                },
                n = m(!1),
                d = L(() => ye("main", `${n.value?"eyeVisible":"eyeInvisible"}`)),
                _ = () => {
                    var $ = {
                        start: 0,
                        end: 0
                    };
                    return $.start = c.value.selectionStart, $.end = c.value.selectionEnd, $
                },
                i = ($, x) => {
                    if (x.length > 1 && !x.includes("•")) {
                        s.value = x;
                        return
                    }
                    let R = x.split("•").join("");
                    if (R) {
                        let Z = s.value.length - (x.length - $.end);
                        s.value = s.value.slice(0, $.end - R.length) + R + s.value.slice(Z)
                    } else s.value = s.value.slice(0, $.end) + s.value.slice($.end + s.value.length - x.length)
                },
                f = $ => {
                    if (n.value) return;
                    if (!$) {
                        c.value.value = "";
                        return
                    }
                    let x = "";
                    for (let R = 0; R < $.length; R++) x += "•";
                    c.value.value = x
                },
                C = $ => {
                    c.value.setSelectionRange($.start, $.end)
                },
                l = () => {
                    o.value = !0
                },
                S = $ => {
                    o.value && (o.value = !1, p($))
                },
                F = () => {
                    n.value = !n.value, n.value ? c.value.value = s.value : f(s.value)
                };
            me(() => {
                s.value = u.value || "", f(s.value)
            });
            const P = localStorage.getItem("language"),
                V = L(() => {
                    let $, x = u.label;
                    switch (P) {
                        case "vi":
                            switch (x) {
                                case "Đặt mật khẩu":
                                    $ = t("setLoginPSW");
                                    break;
                                case "Xác nhận mật khẩu":
                                    $ = t("enterPswConfirmation");
                                    break;
                                default:
                                    $ = t("phEnter") + x;
                                    break
                            }
                            break;
                        default:
                            $ = x
                    }
                    return $
                });
            return ($, x) => {
                const R = E("svg-icon");
                return h(), b("div", bs, [e("div", ks, [y(R, {
                    name: "editPswIcon",
                    class: "passwordInput__container-label__icon"
                }), e("span", null, r($.label), 1)]), e("div", $s, [e("input", {
                    type: n.value ? "text" : "password",
                    placeholder: V.value,
                    maxlength: $.maxlength,
                    onInput: p,
                    onCompositionstart: l,
                    onCompositionend: S,
                    ref_key: "inputPwd",
                    ref: c,
                    value: $.value,
                    autocomplete: "new-password"
                }, null, 40, Ss), e("img", {
                    src: d.value,
                    class: "eye",
                    onClick: F
                }, null, 8, Cs)])])
            }
        }
    });
const le = j(Is, [
        ["__scopeId", "data-v-ea5b66c8"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Login/PasswordInput.vue"]
    ]),
    Ie = {
        moneyup: /^(?!0+$)(?!0*\.0*$)\d{1,11}(\.\d{1,2})?$/,
        redNum: /^([1-9]\d{0,2}|1000)$/,
        requiredNum: /^.{0,20}$/,
        passReg2: /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?![0-9\W_]+$)[a-zA-Z0-9\W_]{8,30}$/,
        passReg3: /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]{8,30}$/,
        outmoneypwd: /^\d{6}$/,
        name: /^[^~`!@#$%^&*+-/=/_()|<\{\}\[\],.:'"//\?\\/>》《]{1,30}$/,
        tuiName: /^[a-zA-Z\s\u4e00-\u9fa50-9][a-zA-Z0-9\s\u4e00-\u9fa5]{1,23}$/,
        yaoma: /^[A-Za-z0-9|A-Za-z|0-9]{6}$/,
        httpCheck: /^((ht|f)tps?):\/\/([\w-]+(\.[\w-]+)*\/?)+(\?([\w\-\.,@?^=%&:\/~\+#]*)+)?$/,
        password: /^[A-Za-z0-9~`!@#$%^&*()_+-='",;.?/|]{6,12}$/,
        account: /^(?![a-zA-Z]+$)[a-zA-Z0-9|0-9]{7,11}$/,
        email: /^[0-9A-Za-zd]+([-_.][0-9A-Za-zd]+)*@([0-9A-Za-zd]+[-.]{0,1})[A-Za-zd]{1,5}$/,
        email1: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        length1: /^.{6,30}$/,
        phone: /\+(9[976]\d|8[987530]\d|6[987]\d|5[90]\d|42\d|3[875]\d|2[98654321]\d|9[8543210]|8[6421]|6[6543210]|5[87654321]|4[987654310]|3[9643210]|2[70]|7|1)\d{1,14}$/,
        phone1: /^(9[976]\d|8[987530]\d|6[987]\d|5[90]\d|42\d|3[875]\d|2[98654321]\d|9[8543210]|8[6421]|6[6543210]|5[87654321]|4[987654310]|3[9643210]|2[70]|7|1)\d{1,14}$/,
        moneys2: /^(-?)\d{1,9}(\.\d{1,2})?$/,
        moneys21: /^\d{1,4}(\.\d{1,2})?$/,
        ip: /^(?:(?:1[0-9][0-9]\.)|(?:2[0-4][0-9]\.)|(?:25[0-5]\.)|(?:[1-9][0-9]\.)|(?:[0-9]\.)){3}(?:(?:1[0-9][0-9])|(?:2[0-4][0-9])|(?:25[0-5])|(?:[1-9][0-9])|(?:[0-9]))$/,
        int: /^[1-9]\d*$/,
        verifyname: /[^a-zA-Z\s+$]/g,
        inputrule: /^[0-9,|]+$/
    },
    Ps = {
        moneyup: "validateDesc1",
        redNum: "validateDesc2",
        requiredNum: "validateDesc3",
        passReg2: "pswRequirements",
        outmoneypwd: "validateDesc5",
        name: "validateDesc6",
        tuiName: "validateDesc7",
        endSpace: "validateDesc8",
        yaoma: "validateDesc9",
        httpCheck: "validateDesc10",
        password: "validateDesc11",
        account: "validateDesc13",
        email: "validateDesc14",
        length1: "validateDesc15",
        phone: "validateDesc16",
        moneys2: "validateDesc17",
        moneys21: "validateDesc18",
        ip: "validateDesc19",
        int: "validateDesc20",
        verifyname: "validateDesc21",
        inputtip: "validateDesc22"
    },
    Pe = g => (pe("data-v-ab583a3a"), g = g(), ve(), g),
    Ts = {
        class: "RpwdPopup"
    },
    Fs = {
        class: "RpwdPopup-head"
    },
    Rs = {
        class: "RpwdPopup-topTip"
    },
    xs = Pe(() => e("br", null, null, -1)),
    Es = {
        class: "RpwdPopup-tip"
    },
    Ls = Pe(() => e("div", {
        class: "tipbg"
    }, null, -1)),
    Vs = {
        class: "RpwdPopup-errorTip"
    },
    Ns = {
        key: 0
    },
    Bs = {
        class: "errorTip"
    },
    Ds = Pe(() => e("br", null, null, -1)),
    Us = {
        class: "RpwdPopup-foot"
    },
    As = q({
        __name: "RpwdPopup",
        props: {
            show: {
                type: Boolean,
                default: !1
            },
            gamePresentation: {
                type: String,
                default: ""
            },
            phoneNumber: {
                type: String,
                default: ""
            },
            phoneNumberType: {
                type: String,
                default: ""
            },
            passwordErrorMaxNum: {
                default: 10
            }
        },
        emits: ["update:show"],
        setup(g, {
            emit: k
        }) {
            const u = g,
                {
                    t
                } = ee();
            K();
            const {
                getSelfCustomerServiceLink: c
            } = be({
                ServerType: 2
            }), s = m(!1), o = te(), p = m(!1), n = m({
                smsvcode: "",
                password: "",
                rePassword: ""
            }), d = L({
                get() {
                    return u.show || !1
                },
                set(C) {
                    C || k("update:show", !1)
                }
            }), _ = async () => {
                if (!u.phoneNumber) return;
                await re(ct({
                    phone: u.phoneNumberType + u.phoneNumber,
                    codeType: Ae.resetPassword
                })) ? we(t("sendSuccess")) : setTimeout(() => {
                    o.setCountDown(0)
                }, 500)
            }, i = async () => {
                if (!n.value.smsvcode.trim()) return A({
                    message: t("registerTip1"),
                    wordBreak: "break-word"
                });
                if (n.value.smsvcode.trim().length != 6) return A({
                    message: t("verifyCode6Digits"),
                    wordBreak: "break-word"
                });
                if (!n.value.password.trim()) return A({
                    message: t("registerTip2"),
                    wordBreak: "break-word"
                });
                if (!Ie.passReg3.test(n.value.password)) {
                    s.value = !0;
                    return
                }
                if (!n.value.rePassword.trim()) return A({
                    message: t("registerTip3"),
                    wordBreak: "break-word"
                });
                if (n.value.password !== n.value.rePassword) {
                    p.value = !0;
                    return
                } else p.value = !1;
                const {
                    password: C,
                    smsvcode: l
                } = n.value;
                let S = {
                    username: u.phoneNumberType + u.phoneNumber,
                    password: C,
                    type: "mobile",
                    smsvcode: l
                };
                await re(qe(S)) && (we(t("rpdsucceed")), localStorage.clear(), k("update:show", !1))
            }, f = () => {
                c()
            };
            return (C, l) => {
                const S = E("svg-icon"),
                    F = E("van-popup");
                return h(), b($e, null, [U(" 规则弹层 begin"), y(F, {
                    show: d.value,
                    "onUpdate:show": l[4] || (l[4] = P => d.value = P),
                    "close-on-click-overlay": !1,
                    position: "bottom",
                    round: ""
                }, {
                    default: z(() => [e("div", Ts, [e("div", Fs, r(a(t)("idlockTitle")), 1), e("div", Rs, [N(r(a(t)("idlockTip1", [g.passwordErrorMaxNum])), 1), xs, N(r(a(t)("idlockTip3")), 1)]), y(ys, {
                        value: n.value.smsvcode,
                        "onUpdate:value": l[0] || (l[0] = P => n.value.smsvcode = P),
                        number: g.phoneNumber,
                        sendFunc: _,
                        numberType: g.phoneNumberType,
                        "type-p": "lock"
                    }, null, 8, ["value", "number", "numberType"]), y(le, {
                        value: n.value.password,
                        "onUpdate:value": l[1] || (l[1] = P => n.value.password = P),
                        label: a(t)("newPSWRest")
                    }, null, 8, ["value", "label"]), D(e("div", Es, [Ls, e("span", null, r(a(t)("pswRule")), 1)], 512), [
                        [G, s.value]
                    ]), y(le, {
                        value: n.value.rePassword,
                        "onUpdate:value": l[2] || (l[2] = P => n.value.rePassword = P),
                        label: a(t)("newPSWconfirm")
                    }, null, 8, ["value", "label"]), e("div", Vs, [p.value ? (h(), b("span", Ns, r(a(t)("unmatchedInput")), 1)) : U("v-if", !0)]), e("div", {
                        class: "gotuserver van-hairline--surround",
                        onClick: f
                    }, [y(S, {
                        name: "customer1"
                    }), N(r(a(t)("contactServicer")), 1)]), e("div", Bs, [N(r(a(t)("wrongTel")), 1), Ds, N(r(a(t)("rpwdPopupTip")), 1)]), e("div", Us, [e("button", {
                        class: "dialogBtn",
                        onClick: i
                    }, r(a(t)("confirm")), 1), e("button", {
                        class: "dialogBtn",
                        onClick: l[3] || (l[3] = P => k("update:show", !1))
                    }, r(a(t)("cancel")), 1)])])]),
                    _: 1
                }, 8, ["show"])], 2112)
            }
        }
    });
const qs = j(As, [
        ["__scopeId", "data-v-ab583a3a"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Login/RpwdPopup.vue"]
    ]),
    Ms = {
        class: "phoneInput__container"
    },
    zs = {
        class: "phoneInput__container-label"
    },
    js = {
        class: "phoneInput__container-input"
    },
    Hs = ["placeholder"],
    Os = q({
        __name: "PhoneInput",
        props: {
            type: {
                type: String,
                required: !0
            },
            showValidate: {
                type: Boolean,
                required: !0
            },
            typeP: {
                type: String,
                required: !1
            },
            numberType: {
                type: String,
                required: !0
            },
            number: {
                type: String,
                required: !0
            }
        },
        emits: ["update:show-validate", "changeT", "changeN"],
        setup(g, {
            expose: k,
            emit: u
        }) {
            const t = g,
                c = m(),
                s = L({
                    get() {
                        return t.number
                    },
                    set(i) {
                        u("changeN", i.replace(/[^0-9]/g, ""))
                    }
                });

            function o(i) {
                i.target.value.length < 6 && u("update:show-validate", !0)
            }

            function p(i) {
                const f = i.target,
                    C = /[\u4e00-\u9fa5]/g;
                f.value = f.value.replace(C, ""), f.value.length > 0 && u("update:show-validate", !1)
            }
            const n = i => {
                u("changeT", i)
            };
            tt(c, () => {
                c.value.close()
            }), me(() => {});
            const d = m();

            function _() {
                W(() => {
                    d.value.focus()
                })
            }
            return k({
                getFocus: _
            }), (i, f) => {
                const C = E("svg-icon"),
                    l = he("only-num");
                return h(), b("div", Ms, [e("div", zs, [y(C, {
                    name: "phone"
                }), e("span", null, r(i.$t("phone")), 1)]), e("div", js, [y(mt, {
                    typeValue: t.numberType,
                    ref_key: "dropDown",
                    ref: c,
                    onChangeT: n
                }, null, 8, ["typeValue"]), D(e("input", {
                    type: "text",
                    name: "userNumber",
                    "onUpdate:modelValue": f[0] || (f[0] = S => s.value = S),
                    placeholder: i.$t("plsEnterTel"),
                    onBlur: o,
                    onInput: p,
                    ref_key: "number",
                    ref: d
                }, null, 40, Hs), [
                    [l],
                    [de, s.value]
                ])])])
            }
        }
    });
const Zs = j(Os, [
        ["__scopeId", "data-v-50aa8bb0"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Login/PhoneInput.vue"]
    ]),
    Ws = g => (pe("data-v-33f88764"), g = g(), ve(), g),
    Gs = {
        class: "signIn__container"
    },
    Xs = {
        class: "signIn__container-button"
    },
    Ys = {
        class: "signIn_footer"
    },
    Js = {
        class: "font24"
    },
    Ks = {
        class: "font24"
    },
    Qs = {
        class: "idlockTip"
    },
    ea = Ws(() => e("br", null, null, -1)),
    ta = ["src"],
    sa = q({
        __name: "SignIn",
        setup(g, {
            expose: k
        }) {
            const u = K(),
                {
                    t
                } = ee(),
                c = m("login"),
                {
                    setLoading: s
                } = Me(),
                o = te(),
                p = m(!1),
                {
                    getSelfCustomerServiceLink: n,
                    isCenterServer: d
                } = be({
                    ServerType: 2
                }),
                _ = m(!1),
                i = m(10),
                f = m();
            let C = !1;
            async function l() {
                if (!C) {
                    if (C = !0, ze() && await new Promise(v => setTimeout(v, 1e3)), C = !1, !o.userForm.number || o.userForm.number.toString().trim() === "") {
                        _.value = !0;
                        return
                    }
                    if (!o.userForm.password || o.userForm.password.toString().trim() === "") return A({
                        message: t("registerTip2"),
                        wordBreak: "break-word"
                    });
                    o.userForm.numberType = o.getUserForm.numberType.replace("+", ""), o.userForm.remember && o.userForm.password.toString().trim() !== "" ? localStorage.setItem("remember", o.userForm.password) : localStorage.setItem("remember", ""), o.isOpenCaptcha && !$.value ? ae() : (s(!0), await o.signIn(o.userForm).then(v => {
                        o.userForm.vCode = "", console.log("res", v)
                    }).catch(v => {
                        var T;
                        console.log("登陆错误1", v), $.value = !1, v.code === 1 && (i.value = ((T = v.data) == null ? void 0 : T.passwordErrorMaxNum) || 10), v.msgCode === 33 ? W(() => I.value = !0) : w(v.msgCode || 0)
                    }).finally(() => {
                        R.value.setShowHiden(!1), s(!1)
                    }))
                }
            }
            const S = () => {
                u.push({
                    name: "register"
                })
            };

            function F() {
                u.push({
                    name: "rpwd"
                }), o.setCurrentView("ResetPassword")
            }

            function P() {
                n()
            }
            const V = v => {
                    o.getUserForm.numberType = v
                },
                $ = m(!1),
                x = v => {
                    o.getUserForm.number = v
                },
                R = m(),
                Z = m(""),
                ie = () => {
                    p.value = !1, n()
                };
            Ne(window, "keydown", v => {
                v.key == "Enter" && l()
            }), me(async () => {
                var T;
                const v = o.getUserForm;
                localStorage.getItem("remember") != null && ((T = localStorage.getItem("remember")) == null ? void 0 : T.toString().trim()) != "" ? v.password = localStorage.getItem("remember") : v.password = "", o.setUserForm({ ...v
                })
            });
            let ue = Se(() => o.userForm.number, v => {
                o.setCountDown(0)
            }, {
                flush: "post"
            });
            const oe = async v => {
                    W(async () => {
                        R.value.startRequestVerify(), s(!0), o.signIn(Object.assign(o.userForm, {
                            captchaId: Z.value,
                            track: v
                        })).then(T => {
                            console.log("res", T)
                        }).catch(T => {
                            var ne;
                            console.log("登陆错误", T), T.code === 1 && (i.value = ((ne = T.data) == null ? void 0 : ne.passwordErrorMaxNum) || 10), T.msgCode === 33 ? (W(() => I.value = !0), $.value = !0) : w(T.msgCode || 0)
                        }).finally(() => {
                            R.value.setShowHiden(!1), s(!1)
                        })
                    })
                },
                ae = () => {
                    W(async () => {
                        R.value.startRequestGenerate();
                        const v = await re(je());
                        v ? (Z.value = v.data.captchaId, R.value.endRequestGenerate(v.data.backgroundImage, v.data.sliderImage)) : R.value.endRequestGenerate(null, null)
                    })
                },
                w = v => {
                    v == 122 && (p.value = !0)
                };
            Be(() => {
                ue(), o.getUserForm.remember || (o.getUserForm.password = "")
            });
            const I = m(!1),
                O = v => {
                    o.userForm.vCode = v, l()
                },
                X = () => {
                    I.value = !1, o.userForm.vCode = ""
                };
            return k({
                showPhoneValidate: _
            }), (v, T) => {
                const ne = E("van-checkbox"),
                    ce = E("svg-icon");
                return h(), b("div", Gs, [y(Zs, {
                    "show-validate": _.value,
                    "onUpdate:showValidate": T[0] || (T[0] = H => _.value = H),
                    ref_key: "phone",
                    ref: f,
                    type: c.value,
                    "number-type": a(o).getUserForm.numberType,
                    number: a(o).userForm.number,
                    onChangeT: V,
                    onChangeN: x
                }, null, 8, ["show-validate", "type", "number-type", "number"]), y(le, {
                    value: a(o).userForm.password,
                    "onUpdate:value": T[1] || (T[1] = H => a(o).userForm.password = H),
                    label: v.$t("password"),
                    maxlength: 32
                }, null, 8, ["value", "label"]), e("div", null, [y(ne, {
                    modelValue: a(o).userForm.rememberpwd,
                    "onUpdate:modelValue": T[2] || (T[2] = H => a(o).userForm.rememberpwd = H)
                }, {
                    default: z(() => [N(r(v.$t("rememberPSW")), 1)]),
                    _: 1
                }, 8, ["modelValue"])]), e("div", Xs, [e("button", {
                    class: M([a(o).userForm.number != "" ? "active" : ""]),
                    onClick: l
                }, r(v.$t("login")), 3), e("button", {
                    class: "register",
                    onClick: S
                }, r(v.$t("register")), 1)]), e("div", Ys, [a(o).isOpenForgetPasswordSMSState || a(o).isOpenForgetPasswordEmailState ? (h(), b("div", {
                    key: 0,
                    class: "forgetcon",
                    onClick: F
                }, [y(ce, {
                    name: "clock_b",
                    class: "forgetbg"
                }), e("div", Js, r(v.$t("forgetPSW")), 1)])) : U("v-if", !0), e("div", {
                    class: "customcon",
                    onClick: P
                }, [a(d) ? (h(), J(ce, {
                    key: 0,
                    name: "serverTicket1",
                    class: "forgetbg"
                })) : (h(), J(ce, {
                    key: 1,
                    name: "customer_b",
                    class: "forgetbg"
                })), e("div", Ks, r(a(d) ? a(t)("serverTicket") : v.$t("customerServiceTitle")), 1)])]), y(We, {
                    ref_key: "captchaRef",
                    ref: R,
                    "refresh-color": "#FFFFFF",
                    "show-refresh": !0,
                    text: a(t)("slideCaptchaText"),
                    onFinish: oe,
                    onRefresh: ae
                }, null, 8, ["text"]), U("10锁定密码弹窗"), a(o).isOpenForgetPasswordSMSState && p.value ? (h(), J(qs, {
                    key: 0,
                    show: p.value,
                    "onUpdate:show": T[3] || (T[3] = H => p.value = H),
                    phoneNumber: a(o).getUserForm.number,
                    phoneNumberType: a(o).getUserForm.numberType,
                    passwordErrorMaxNum: i.value
                }, null, 8, ["show", "phoneNumber", "phoneNumberType", "passwordErrorMaxNum"])) : (h(), J(He, {
                    key: 1,
                    show: p.value,
                    "onUpdate:show": T[5] || (T[5] = H => p.value = H),
                    "show-cancel-btn": !0,
                    title: v.$t("idlockTitle")
                }, {
                    content: z(() => [e("div", Qs, [N(r(v.$t("idlockTip1", [i.value])) + " ", 1), ea, N(r(v.$t("idlockTip2")), 1)])]),
                    footer: z(() => [e("button", {
                        class: "dialogBtn",
                        onClick: T[4] || (T[4] = H => p.value = !1)
                    }, r(v.$t("cancel")), 1), e("button", {
                        class: "dialogBtn",
                        onClick: ie
                    }, [e("img", {
                        src: a(ye)("main", "iconservr")
                    }, null, 8, ta), N(" " + r(v.$t("contactServicer")), 1)])]),
                    _: 1
                }, 8, ["show", "title"])), U(" 验证弹窗 "), y(Ze, {
                    showPopup: I.value,
                    onOnConfirm: O,
                    onOnBack: X
                }, null, 8, ["showPopup"])])
            }
        }
    });
const aa = j(sa, [
        ["__scopeId", "data-v-33f88764"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Login/SignIn.vue"]
    ]),
    oa = {
        class: "verifyInput__container"
    },
    na = {
        class: "verifyInput__container-label"
    },
    ra = {
        key: 0
    },
    la = {
        key: 1
    },
    ia = {
        class: "verifyInput__container-input"
    },
    ua = ["placeholder"],
    ca = {
        key: 0
    },
    da = {
        key: 1
    },
    pa = {
        class: "verifyInput__container-tip"
    },
    va = q({
        __name: "VerifyEmailInput",
        props: {
            value: {
                type: String,
                required: !1
            },
            typeP: {
                type: String,
                required: !1
            },
            isShowVerifyT: {
                type: Boolean,
                required: !1
            },
            placeholder: {
                type: String,
                required: !1,
                default: ge.global.t("registerTip6")
            },
            sendFunc: {
                type: Function,
                required: !1
            },
            number: {
                type: String,
                required: !1
            },
            numberType: {
                type: String,
                required: !1
            },
            showVerify: {
                type: Boolean,
                required: !1,
                default: !0
            },
            email: {
                type: String,
                required: !1,
                default: ""
            },
            loginType: {
                type: String,
                required: !1
            }
        },
        emits: ["update:value"],
        setup(g, {
            emit: k
        }) {
            const u = g;
            ee();
            const t = te(),
                c = K(),
                s = L({
                    get() {
                        return u.value || ""
                    },
                    set(i) {
                        k("update:value", i)
                    }
                }),
                o = m(!0);
            async function p() {
                o.value && (o.value = !1), !(t.countEmailDown > 0) && (t.sendEmailCode(), u.sendFunc && u.sendFunc())
            }
            const n = L(() => localStorage.getItem("email") || u.email),
                d = i => {
                    const f = i.target;
                    f.value = f.value.replace(/\s+/g, ""), f.value = f.value.replace(/[^\d]/g, "")
                };

            function _() {
                c.push({
                    name: "CustomerService"
                })
            }
            return (i, f) => {
                const C = E("svg-icon"),
                    l = E("van-icon");
                return D((h(), b("div", oa, [D(e("div", na, [y(C, {
                    name: "safeIcon",
                    class: "verifyInput__container-label__icon"
                }), i.typeP === "updateEmail" || i.typeP === "lock" ? (h(), b("span", ra, r(i.$t("sendVerifyCodeTo")) + " " + r(a(dt)(n.value)), 1)) : (h(), b("span", la, r(i.$t("verifyCode")), 1))], 512), [
                    [G, !(i.isShowVerifyT === !1 && i.typeP === "updateEmail")]
                ]), e("div", ia, [D(e("input", {
                    type: "text",
                    "onUpdate:modelValue": f[0] || (f[0] = S => s.value = S),
                    placeholder: i.$t("phEnterVerificationCode"),
                    maxlength: "6",
                    onInput: d
                }, null, 40, ua), [
                    [de, s.value]
                ]), e("button", {
                    onClick: p,
                    class: M({
                        inActive: a(t).countEmailDown > 0
                    })
                }, [a(t).countEmailDown === 0 ? (h(), b("span", ca, r(i.$t("send")), 1)) : (h(), b("span", da, r(a(t).countEmailDown) + "S ", 1))], 2)]), D(e("div", pa, [y(l, {
                    name: "warning-o"
                }), e("span", null, r(i.$t("codeUnreceived")) + "?", 1), e("span", {
                    onClick: f[1] || (f[1] = S => _())
                }, r(i.$t("contactServicer")), 1)], 512), [
                    [G, !o.value]
                ])], 512)), [
                    [G, i.showVerify]
                ])
            }
        }
    });
const ma = j(va, [
        ["__scopeId", "data-v-484b25b1"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Login/VerifyEmailInput.vue"]
    ]),
    Te = g => (pe("data-v-95ce4137"), g = g(), ve(), g),
    ga = {
        class: "RpwdPopup"
    },
    _a = {
        class: "RpwdPopup-head"
    },
    fa = {
        class: "RpwdPopup-topTip"
    },
    ha = Te(() => e("br", null, null, -1)),
    wa = {
        class: "RpwdPopup-tip"
    },
    ya = Te(() => e("div", {
        class: "tipbg"
    }, null, -1)),
    ba = {
        class: "RpwdPopup-errorTip"
    },
    ka = {
        key: 0
    },
    $a = {
        class: "errorTip"
    },
    Sa = Te(() => e("br", null, null, -1)),
    Ca = {
        class: "RpwdPopup-foot"
    },
    Ia = q({
        __name: "EmailRpwdPopup",
        props: {
            show: {
                type: Boolean,
                default: !1
            },
            gamePresentation: {
                type: String,
                default: ""
            },
            email: {
                type: String,
                default: ""
            },
            passwordErrorMaxNum: {
                default: 10
            }
        },
        emits: ["update:show"],
        setup(g, {
            emit: k
        }) {
            const u = g,
                {
                    t
                } = ee();
            K();
            const c = m(!1),
                {
                    getSelfCustomerServiceLink: s
                } = be({
                    ServerType: 2
                }),
                o = te(),
                p = m(!1),
                n = m({
                    smsvcode: "",
                    password: "",
                    rePassword: ""
                }),
                d = L({
                    get() {
                        return u.show || !1
                    },
                    set(C) {
                        C || k("update:show", !1)
                    }
                }),
                _ = async () => {
                    if (!u.email) return;
                    await re(pt({
                        email: u.email,
                        emailType: Ae.resetPassword
                    })) ? we(t("sendSuccess")) : setTimeout(() => {
                        o.setCountEmailDown(0)
                    }, 500)
                },
                i = async () => {
                    if (!n.value.smsvcode.trim()) return A({
                        message: t("registerTip6"),
                        wordBreak: "break-word"
                    });
                    if (n.value.smsvcode.trim().length != 6) return A({
                        message: t("verifyCode6Digits"),
                        wordBreak: "break-word"
                    });
                    if (!n.value.password.trim()) return A({
                        message: t("registerTip2"),
                        wordBreak: "break-word"
                    });
                    if (!Ie.passReg3.test(n.value.password)) {
                        c.value = !0;
                        return
                    }
                    if (!n.value.rePassword.trim()) return A({
                        message: t("registerTip3"),
                        wordBreak: "break-word"
                    });
                    if (n.value.password !== n.value.rePassword) {
                        p.value = !0;
                        return
                    } else p.value = !1;
                    const {
                        password: C,
                        smsvcode: l
                    } = n.value;
                    let S = {
                        username: u.email,
                        type: "email",
                        password: C,
                        smsvcode: l
                    };
                    await re(qe(S)) && (we(t("rpdsucceed")), localStorage.clear(), k("update:show", !1))
                },
                f = () => {
                    s()
                };
            return (C, l) => {
                const S = E("svg-icon"),
                    F = E("van-popup");
                return h(), b($e, null, [U(" 规则弹层 begin"), y(F, {
                    show: d.value,
                    "onUpdate:show": l[4] || (l[4] = P => d.value = P),
                    "close-on-click-overlay": !1,
                    position: "bottom",
                    round: ""
                }, {
                    default: z(() => [e("div", ga, [e("div", _a, r(a(t)("idlockTitle")), 1), e("div", fa, [N(r(a(t)("idlockTip1", [g.passwordErrorMaxNum])), 1), ha, N(r(a(t)("idlockTip3")), 1)]), y(ma, {
                        value: n.value.smsvcode,
                        "onUpdate:value": l[0] || (l[0] = P => n.value.smsvcode = P),
                        sendFunc: _,
                        email: g.email,
                        "type-p": "lock"
                    }, null, 8, ["value", "email"]), y(le, {
                        value: n.value.password,
                        "onUpdate:value": l[1] || (l[1] = P => n.value.password = P),
                        label: a(t)("newPSWRest")
                    }, null, 8, ["value", "label"]), D(e("div", wa, [ya, e("span", null, r(a(t)("pswRule")), 1)], 512), [
                        [G, c.value]
                    ]), y(le, {
                        value: n.value.rePassword,
                        "onUpdate:value": l[2] || (l[2] = P => n.value.rePassword = P),
                        label: a(t)("newPSWconfirm")
                    }, null, 8, ["value", "label"]), e("div", ba, [p.value ? (h(), b("span", ka, r(a(t)("unmatchedInput")), 1)) : U("v-if", !0)]), e("div", {
                        class: "gotuserver",
                        onClick: f
                    }, [y(S, {
                        name: "customer1"
                    }), N(r(a(t)("contactServicer")), 1)]), e("div", $a, [N(r(a(t)("wrongemail")), 1), Sa, N(r(a(t)("rpwdEmailPopupTip")), 1)]), e("div", Ca, [e("button", {
                        class: "dialogBtn",
                        onClick: i
                    }, r(a(t)("confirm")), 1), e("button", {
                        class: "dialogBtn",
                        onClick: l[3] || (l[3] = P => k("update:show", !1))
                    }, r(a(t)("cancel")), 1)])])]),
                    _: 1
                }, 8, ["show"])], 2112)
            }
        }
    });
const Pa = j(Ia, [
        ["__scopeId", "data-v-95ce4137"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Login/EmailRpwdPopup.vue"]
    ]),
    Ta = {
        class: "emailcontainer"
    },
    Fa = {
        class: "emailinput__container"
    },
    Ra = {
        class: "emailinput__container-label"
    },
    xa = {
        class: "emailinput__container-input"
    },
    Ea = ["placeholder"],
    La = q({
        __name: "EmailInput",
        props: {
            type: {
                type: String,
                required: !0
            },
            email: {
                type: String,
                required: !0
            }
        },
        emits: ["update:show-validate", "changeN"],
        setup(g, {
            expose: k,
            emit: u
        }) {
            const t = g,
                c = te(),
                s = L({
                    get() {
                        return t.email
                    },
                    set(d) {
                        u("changeN", d)
                    }
                });

            function o(d) {
                const _ = d.target,
                    i = /[\u4e00-\u9fa5]/g;
                _.value = _.value.replace(i, ""), _.value.length > 0 && u("update:show-validate", !1)
            }
            const p = m();

            function n() {
                W(() => {
                    p.value.focus()
                })
            }
            return k({
                getFocus: n
            }), (d, _) => {
                const i = E("svg-icon");
                return h(), b("div", Ta, [e("div", Fa, [e("div", Ra, [y(i, {
                    name: "email",
                    class: "emailinput__container-label__icon"
                }), e("span", null, r(a(c).isOpenExternalAccount ? `${d.$t("otherlogin")} ${d.$t("login")}` : d.$t("email")), 1)]), e("div", xa, [D(e("input", {
                    type: "text",
                    name: "userEmail",
                    maxlength: "250",
                    "onUpdate:modelValue": _[0] || (_[0] = f => s.value = f),
                    placeholder: d.$t("inputemail"),
                    onInput: o,
                    ref_key: "email",
                    ref: p
                }, null, 40, Ea), [
                    [de, s.value]
                ])])])])
            }
        }
    });
const Va = j(La, [
        ["__scopeId", "data-v-4499df08"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Login/EmailInput.vue"]
    ]),
    Na = g => (pe("data-v-436a69c4"), g = g(), ve(), g),
    Ba = {
        class: "signIn__container"
    },
    Da = {
        class: "signIn__container-button"
    },
    Ua = {
        class: "signIn_footer"
    },
    Aa = {
        class: "font24"
    },
    qa = {
        class: "font24"
    },
    Ma = {
        class: "idlockTip"
    },
    za = Na(() => e("br", null, null, -1)),
    ja = ["src"],
    Ha = q({
        __name: "EmailSignIn",
        setup(g) {
            const k = K(),
                {
                    t: u
                } = ee(),
                t = m(10),
                {
                    setLoading: c
                } = Me(),
                s = te(),
                o = m(!1),
                {
                    getSelfCustomerServiceLink: p,
                    isCenterServer: n
                } = be({
                    ServerType: 2
                }),
                d = m(!1),
                _ = m(),
                i = m("login"),
                f = m(!1);
            async function C() {
                if (ze() && await new Promise(w => setTimeout(w, 500)), !(!s.userForm.email || s.userForm.email.toString().trim() === "")) {
                    if (!s.isOpenExternalAccount && !Ie.email1.test(s.userForm.email)) return A({
                        message: u(Ps.email),
                        wordBreak: "break-word"
                    });
                    if (!s.userForm.password || s.userForm.password.toString().trim() === "") return A({
                        message: u("registerTip2"),
                        wordBreak: "break-word"
                    });
                    s.userForm.remember && s.userForm.password.toString().trim() !== "" ? localStorage.setItem("remember", s.userForm.password) : localStorage.setItem("remember", ""), s.isOpenCaptcha && !f.value ? oe() : (c(!0), await s.signIn(s.userForm).then(w => {
                        console.log("res", w)
                    }).catch(w => {
                        var I;
                        f.value = !1, w.code === 1 && (t.value = ((I = w.data) == null ? void 0 : I.passwordErrorMaxNum) || 10), w.msgCode === 33 ? d.value = !0 : ae(w.msgCode || 0)
                    }).finally(() => {
                        V.value.setShowHiden(!1), c(!1)
                    }))
                }
            }
            const l = () => {
                k.push({
                    name: "register"
                })
            };

            function S() {
                k.push({
                    name: "rpwd"
                }), s.setCurrentView("ResetPassword")
            }

            function F() {
                p()
            }
            const P = w => {
                    s.getUserForm.email = w
                },
                V = m(),
                $ = m(""),
                x = () => {
                    o.value = !1, k.push({
                        name: "CustomerService"
                    })
                };
            Ne(window, "keydown", w => {
                w.key == "Enter" && C()
            });
            const R = w => {
                    s.userForm.vCode = w, C()
                },
                Z = () => {
                    d.value = !1, s.userForm.vCode = ""
                };
            me(async () => {
                var I;
                const w = s.getUserForm;
                localStorage.getItem("remember") != null && ((I = localStorage.getItem("remember")) == null ? void 0 : I.toString().trim()) != "" ? w.password = localStorage.getItem("remember") : w.password = "", s.setUserForm({ ...w
                })
            });
            let ie = Se(() => s.userForm.number, w => {
                s.setCountDown(0)
            }, {
                flush: "post"
            });
            const ue = async w => {
                    W(async () => {
                        V.value.startRequestVerify(), c(!0), s.signIn(Object.assign(s.userForm, {
                            captchaId: $.value,
                            track: w
                        })).then(I => {
                            s.userForm.vCode = "", console.log("res", I)
                        }).catch(I => {
                            var O;
                            console.log("登陆错误", I), I.code === 1 && (t.value = ((O = I.data) == null ? void 0 : O.passwordErrorMaxNum) || 10), I.msgCode === 33 ? (W(() => d.value = !0), f.value = !0) : ae(I.msgCode || 0)
                        }).finally(() => {
                            V.value.setShowHiden(!1), c(!1)
                        })
                    })
                },
                oe = () => {
                    W(async () => {
                        V.value.startRequestGenerate();
                        const w = await re(je());
                        w ? ($.value = w.data.captchaId, V.value.endRequestGenerate(w.data.backgroundImage, w.data.sliderImage)) : V.value.endRequestGenerate(null, null)
                    })
                },
                ae = w => {
                    w == 122 && (o.value = !0)
                };
            return Be(() => {
                ie(), s.getUserForm.remember || (s.getUserForm.password = "")
            }), (w, I) => {
                const O = E("van-checkbox"),
                    X = E("svg-icon");
                return h(), b("div", Ba, [y(Va, {
                    ref_key: "email",
                    ref: _,
                    type: i.value,
                    email: a(s).userForm.email,
                    onChangeN: P
                }, null, 8, ["type", "email"]), y(le, {
                    value: a(s).userForm.password,
                    "onUpdate:value": I[0] || (I[0] = v => a(s).userForm.password = v),
                    label: w.$t("password"),
                    maxlength: 32
                }, null, 8, ["value", "label"]), e("div", null, [y(O, {
                    modelValue: a(s).userForm.rememberpwd,
                    "onUpdate:modelValue": I[1] || (I[1] = v => a(s).userForm.rememberpwd = v)
                }, {
                    default: z(() => [N(r(w.$t("rememberPSW")), 1)]),
                    _: 1
                }, 8, ["modelValue"])]), e("div", Da, [e("button", {
                    class: M([a(s).userForm.email != "" ? "active" : ""]),
                    onClick: C
                }, r(w.$t("login")), 3), e("button", {
                    class: "register",
                    onClick: l
                }, r(w.$t("register")), 1)]), e("div", Ua, [a(s).isOpenForgetPasswordSMSState || a(s).isOpenForgetPasswordEmailState ? (h(), b("div", {
                    key: 0,
                    class: "forgetcon",
                    onClick: S
                }, [y(X, {
                    name: "clock_b",
                    class: "forgetbg"
                }), e("div", Aa, r(w.$t("forgetPSW")), 1)])) : U("v-if", !0), e("div", {
                    class: "customcon",
                    onClick: F
                }, [a(n) ? (h(), J(X, {
                    key: 0,
                    name: "serverTicket1",
                    class: "forgetbg"
                })) : (h(), J(X, {
                    key: 1,
                    name: "customer_b",
                    class: "forgetbg"
                })), e("div", qa, r(a(n) ? a(u)("serverTicket") : w.$t("customerServiceTitle")), 1)])]), y(We, {
                    ref_key: "captchaRef",
                    ref: V,
                    "refresh-color": "#FFFFFF",
                    "show-refresh": !0,
                    text: a(u)("slideCaptchaText"),
                    onFinish: ue,
                    onRefresh: oe
                }, null, 8, ["text"]), U("10锁定密码弹窗"), a(s).isOpenForgetPasswordEmailState && o.value ? (h(), J(Pa, {
                    key: 0,
                    show: o.value,
                    "onUpdate:show": I[2] || (I[2] = v => o.value = v),
                    email: a(s).getUserForm.email,
                    passwordErrorMaxNum: t.value
                }, null, 8, ["show", "email", "passwordErrorMaxNum"])) : (h(), J(He, {
                    key: 1,
                    show: o.value,
                    "onUpdate:show": I[4] || (I[4] = v => o.value = v),
                    "show-cancel-btn": !0,
                    title: w.$t("idlockTitle")
                }, {
                    content: z(() => [e("div", Ma, [N(r(w.$t("idlockTip1", [t.value])) + " ", 1), za, N(r(w.$t("idlockTip2")), 1)])]),
                    footer: z(() => [e("button", {
                        class: "dialogBtn",
                        onClick: I[3] || (I[3] = v => o.value = !1)
                    }, r(w.$t("cancel")), 1), e("button", {
                        class: "dialogBtn",
                        onClick: x
                    }, [e("img", {
                        src: a(ye)("main", "iconservr")
                    }, null, 8, ja), N(" " + r(w.$t("contactServicer")), 1)])]),
                    _: 1
                }, 8, ["show", "title"])), U(" 验证弹窗 "), y(Ze, {
                    showPopup: d.value,
                    onOnConfirm: R,
                    onOnBack: Z
                }, null, 8, ["showPopup"])])
            }
        }
    });
const Oa = j(Ha, [
        ["__scopeId", "data-v-436a69c4"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Login/EmailSignIn.vue"]
    ]),
    Za = {
        class: "login__container-heading"
    },
    Wa = {
        class: "login__container-heading__title"
    },
    Ga = {
        class: "login__container-heading__subTitle"
    },
    Xa = {
        class: "login_container-tab"
    },
    Ya = {
        class: "login__container-form"
    },
    to = q({
        __name: "index",
        setup(g) {
            const {
                t: k
            } = ge.global, u = K(), t = te();
            t.getRegisterState();
            const c = m("mobile"),
                s = m(void 0);
            t.userForm.logintype = c.value;
            const {
                openAll: o
            } = vt();

            function p() {
                u.replace("/")
            }
            const n = d => {
                c.value = d, t.userForm.logintype = d, t.userForm.password = "", t.remember(!0)
            };
            return st((d, _, i) => {
                i(), d.name === "home" && o()
            }), me(async () => {
                const d = (await at(() =>
                    import ("./chunk.fingerprintjs-ecece7fc.js"), ["assets/js/chunk.fingerprintjs-ecece7fc.js", "assets/js/common.modules-6e40a8be.js", "assets/css/common-05d2aa17.css"])).default;
                if (!localStorage.getItem("arvId")) try {
                    const i = await (await d.load()).get();
                    localStorage.setItem("arvId", i.visitorId)
                } catch (_) {
                    console.error("Error generating fingerprint:", _)
                }
                t.remember(!0)
            }), (d, _) => {
                const i = E("NavBar"),
                    f = E("svg-icon");
                return h(), b("div", {
                    class: "login__container",
                    ref_key: "loginContainerRef",
                    ref: s
                }, [y(i, {
                    onClickLeft: p,
                    class: "main",
                    leftArrow: !0,
                    headLogo: !0
                }, {
                    right: z(() => [y(Ct)]),
                    _: 1
                }), e("div", Za, [e("h1", Wa, r(a(k)("login")), 1), e("div", Ga, [e("div", null, r(d.$t("pleaseloginphoneoremail")), 1), e("div", null, r(d.$t("forgetyourpassword")), 1)])]), e("div", Xa, [e("div", {
                    class: M(["tab", [c.value == "mobile" ? "active" : ""]]),
                    onClick: _[0] || (_[0] = C => n("mobile"))
                }, [y(f, {
                    name: "phone"
                }), e("div", null, r(d.$t("phoneN")), 1)], 2), e("div", {
                    class: M(["tab", [c.value == "email" ? "active" : ""]]),
                    onClick: _[1] || (_[1] = C => n("email"))
                }, [e("div", null, [y(f, {
                    name: "email"
                }), D(y(f, {
                    name: "user"
                }, null, 512), [
                    [G, a(t).isOpenExternalAccount]
                ])]), e("div", null, r(a(t).isOpenExternalAccount ? d.$t("otherlogin") : d.$t("emaillogin")), 1)], 2)]), e("div", Ya, [e("div", {
                    class: M(["tab-content", [c.value == "mobile" ? "activecontent" : ""]])
                }, [y(aa, {
                    ref: "signIn"
                }, null, 512)], 2), e("div", {
                    class: M(["tab-content", [c.value == "email" ? "activecontent" : ""]])
                }, [y(Oa, {
                    ref: "signIn"
                }, null, 512)], 2)])], 512)
            }
        }
    });
export {
    Va as E, bt as L, le as P, We as S, ys as V, to as _, Ze as a, ma as b, Ps as c, Zs as d, Ct as e, Ie as v
};