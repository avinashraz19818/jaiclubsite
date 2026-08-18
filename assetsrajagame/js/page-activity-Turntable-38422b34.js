import {
    H as S,
    T as H,
    A as B,
    r as C,
    D,
    I as $,
    J as _,
    R as u,
    P as n,
    K as t,
    Q as e,
    aA as j,
    at as F,
    an as P,
    au as A,
    $ as K,
    aB as E,
    aC as V,
    O as c,
    aI as G,
    M,
    N as z,
    C as X
} from "./common.modules-6e40a8be.js";
import {
    $ as x,
    g as Y,
    c as w,
    a0 as Z,
    _ as L
} from "./page-activity-ActivityDetail-dd640e64.js";
import {
    L as tt,
    r as et
} from "./page-activity-DailySignIn-ba87f2c6.js";
import {
    D as nt
} from "./page-activity-Championship-a8f79f5a.js";
const st = "/assets/png/bg-9bfd9862.png",
    at = "/assets/png/zp-e42d4a86.png",
    lt = "/assets/png/btn-25f23fd7.png",
    ot = v => (E("data-v-8eaaa6b6"), v = v(), V(), v),
    it = {
        class: "turntable-page"
    },
    rt = ot(() => t("div", {
        class: "turntable-page-header"
    }, [t("img", {
        src: st,
        alt: ""
    })], -1)),
    ut = {
        class: "turntable-wrap"
    },
    dt = {
        class: "turntable-back"
    },
    ct = {
        class: "turntable-rule"
    },
    _t = ["src"],
    pt = {
        class: "turntable-item"
    },
    vt = {
        class: "label"
    },
    bt = {
        class: "wallet"
    },
    ht = {
        class: "turntable-item"
    },
    gt = {
        class: "label"
    },
    mt = {
        class: "count"
    },
    ft = {
        class: "count-progress"
    },
    $t = {
        class: "turntable-entry"
    },
    yt = {
        class: "turntable-title"
    },
    wt = {
        class: "turntable-table"
    },
    Tt = {
        class: "turntable-table-titlebox"
    },
    kt = {
        class: "turntable-table-title"
    },
    Rt = {
        class: "turntable-table-title"
    },
    Ct = {
        class: "turntable-table-title"
    },
    St = {
        class: "rewardType"
    },
    Lt = {
        key: 0,
        class: "rotateNum"
    },
    It = {
        key: 1,
        class: "rotateNum"
    },
    Nt = {
        style: {
            "text-align": "center"
        }
    },
    jt = {
        class: "rewardWin"
    },
    At = S({
        __name: "index",
        setup(v) {
            const p = H(),
                {
                    t: d
                } = B(),
                b = C(),
                h = C(null),
                {
                    getTurntabl: i,
                    store: r,
                    pull: g,
                    prizes: a,
                    recordQuery: f,
                    getTurntablAmount: T,
                    onEnd: y,
                    onStart: I,
                    myLucky: W,
                    onClick: Q
                } = x(),
                U = [{
                    padding: "0px",
                    imgs: [{
                        src: at,
                        width: "100%",
                        height: "100%",
                        rotate: !0
                    }]
                }],
                q = [{
                    radius: "30%",
                    pointer: !0,
                    imgs: [{
                        src: lt,
                        top: -(204 / 4),
                        width: 158 / 2,
                        height: 204 / 2
                    }]
                }],
                J = {
                    1: d("amountReward"),
                    2: d("physicalReward")
                },
                N = async l => {
                    p.push({
                        name: l
                    })
                };
            return D(() => {
                var k, m;
                const l = ((k = b.value) == null ? void 0 : k.offsetWidth) || 350,
                    o = ((m = b.value) == null ? void 0 : m.offsetHeight) || 350;
                h.value = {
                    width: l,
                    height: o
                }, i()
            }), (l, o) => {
                const k = $("NavBar"),
                    m = $("svg-icon");
                return c(), _("div", it, [u(k, {
                    title: l.$t("activityTurntable"),
                    class: "white",
                    placeholder: !1,
                    "left-arrow": "",
                    onClickLeft: n(Q)
                }, null, 8, ["title", "onClickLeft"]), rt, t("div", ut, [t("div", dt, [t("div", ct, [t("h3", null, e(l.$t("code9101")), 1), t("img", {
                    class: "svg",
                    src: n(Y)("activity/Turntable", "frame", "svg"),
                    alt: ""
                }, null, 8, _t)]), t("div", pt, [t("span", vt, e(l.$t("depositMoney")), 1), t("div", bt, [t("span", null, e(n(w)(n(r).amount)), 1), t("span", {
                    class: "re",
                    onClick: o[0] || (o[0] = (...s) => n(T) && n(T)(...s))
                }, [u(m, {
                    name: "refresh"
                })])])]), t("div", ht, [t("span", gt, e(l.$t("turntableCount")), 1), t("div", mt, [t("span", ft, e(n(r).rotateCount), 1), j("/" + e(n(r).count), 1)])])]), t("div", {
                    class: "turntable-main",
                    ref_key: "content",
                    ref: b
                }, [h.value ? (c(), F(n(G), {
                    key: 0,
                    ref_key: "myLucky",
                    ref: W,
                    onStart: n(I),
                    onEnd: n(y),
                    prizes: n(a),
                    width: h.value.width,
                    height: h.value.height,
                    buttons: q,
                    blocks: U,
                    defaultConfig: {
                        offsetDegree: -20,
                        accelerationTime: 1e3
                    },
                    defaultStyle: {
                        lineHeight: 15
                    }
                }, null, 8, ["onStart", "onEnd", "prizes", "width", "height"])) : P("v-if", !0)], 512), t("ul", $t, [t("li", {
                    class: "turntable-entry-item",
                    onClick: o[1] || (o[1] = s => N("Turntable-Introduce"))
                }, [u(m, {
                    name: "activityIntro"
                }), t("p", null, e(l.$t("activityIntroduce")), 1)]), t("li", {
                    class: "turntable-entry-item",
                    onClick: o[2] || (o[2] = s => N("Turntable-Detail"))
                }, [u(m, {
                    name: "activityDetail"
                }), t("p", null, e(l.$t("eventDetails")), 1)]), t("li", {
                    class: "turntable-entry-item",
                    onClick: o[3] || (o[3] = s => N("Turntable-Rules"))
                }, [u(m, {
                    name: "activityRule"
                }), t("p", null, e(l.$t("firstSaveRule")), 1)])]), t("div", yt, [u(m, {
                    name: "historyHead"
                }), t("span", null, e(l.$t("record")), 1)]), t("div", wt, [t("div", Tt, [t("div", kt, e(l.$t("turntableTime")), 1), t("div", Rt, e(l.$t("winType")), 1), t("div", Ct, e(l.$t("turntableWin")), 1)]), u(tt, {
                    distance: 300,
                    api: n(Z),
                    list: n(r).turntableRecord,
                    "onUpdate:list": o[4] || (o[4] = s => n(r).turntableRecord = s),
                    "page-query": n(f),
                    "onUpdate:pageQuery": o[5] || (o[5] = s => K(f) ? f.value = s : null),
                    isAutoLoad: !0,
                    ref_key: "pull",
                    ref: g
                }, {
                    content: A(() => [t("ul", null, [(c(!0), _(M, null, z(n(r).turntableRecord, (s, R) => (c(), _("li", {
                        key: R
                    }, [t("div", null, [t("p", null, e(s.drawTime), 1)]), t("div", St, e(J[s.rewardType]), 1), s.rewardType === 1 ? (c(), _("div", Lt, e(n(w)(s.rewardAmount)), 1)) : (c(), _("div", It, e(s.rewardSetting), 1))]))), 128))])]),
                    _: 1
                }, 8, ["api", "list", "page-query"])])]), u(nt, {
                    show: n(r).dialog,
                    "onUpdate:show": o[6] || (o[6] = s => n(r).dialog = s),
                    "img-url": "succeed",
                    onConfirm: o[7] || (o[7] = s => n(r).dialog = !1),
                    "show-cancel-btn": !1,
                    confirmText: l.$t("sure"),
                    title: l.$t("succTip1")
                }, {
                    title: A(() => {
                        var s, R, O;
                        return [t("div", Nt, [j(e(l.$t("turntableWinTip")), 1), t("span", jt, e(((s = n(r).result) == null ? void 0 : s.rewardType) === 1 ? n(w)((R = n(r).result) == null ? void 0 : R.rewardSetting) : (O = n(r).result) == null ? void 0 : O.rewardSetting), 1)])]
                    }),
                    _: 1
                }, 8, ["show", "confirmText", "title"])])
            }
        }
    });
const Bt = L(At, [
        ["__scopeId", "data-v-8eaaa6b6"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/activity/Turntable/index.vue"]
    ]),
    ye = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Bt
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Dt = v => (E("data-v-938fabbd"), v = v(), V(), v),
    Pt = {
        class: "turntable-detail"
    },
    Mt = {
        class: "turntable-detail-wrap"
    },
    zt = {
        class: "turntable-detail-hero"
    },
    xt = {
        class: "turntable-detail-hero__wrapper"
    },
    Ot = {
        class: "turntable-detail-hero__wrapper-titlebox"
    },
    Ht = {
        class: "turntable-detail-hero__wrapper-title"
    },
    Et = {
        class: "turntable-detail-hero__wrapper-title"
    },
    Vt = {
        class: "turntable-detail-hero__wrapper-title"
    },
    Wt = {
        class: "targetAmount"
    },
    Qt = {
        class: "rotateNum"
    },
    Ut = Dt(() => t("div", null, "00:00-23:59", -1)),
    qt = {
        class: "turntable-detail-tips"
    },
    Jt = ["innerHTML"],
    Ft = S({
        __name: "index",
        setup(v) {
            const {
                t: p
            } = B(), {
                getTurntablInfo: d,
                store: b,
                onClick: h
            } = x(), i = C([p("turntableRule2"), p("turntableRule3"), p("turntableRule4"), p("turntableRule5")]), r = {
                1: p("singleDeposit"),
                2: p("cumulativeDeposits")
            }, g = X(() => b.taskList[b.taskList.length - 1]);
            return D(() => {
                d()
            }), (a, f) => {
                const T = $("NavBar");
                return c(), _("div", Pt, [u(T, {
                    title: a.$t("activityDestitle"),
                    placeholder: !1,
                    "left-arrow": "",
                    onClickLeft: n(h)
                }, null, 8, ["title", "onClickLeft"]), t("div", Mt, [t("div", zt, [t("div", xt, [t("div", Ot, [t("div", Ht, e(a.$t("turntableTask")), 1), t("div", Et, e(a.$t("turntableCount")), 1), t("div", Vt, e(a.$t("turntableTime")), 1)]), t("ul", null, [(c(!0), _(M, null, z(n(b).taskList, (y, I) => (c(), _("li", {
                    key: I
                }, [t("div", null, [t("p", Wt, e(n(w)(y.targetAmount)), 1), t("p", null, e(r[y.taskType]) + e(a.$t("amount")), 1)]), t("div", Qt, "+" + e(y.rotateNum), 1), Ut]))), 128))])])])]), u(et, {
                    name: a.$t("rule"),
                    render: "html",
                    tiplist: i.value
                }, {
                    default: A(() => [t("div", qt, [t("p", null, e(a.$t("example")) + "：", 1), g.value ? (c(), _("p", {
                        key: 0,
                        innerHTML: a.$t("turntableExample", [n(w)(g.value.targetAmount), g.value.rotateNum])
                    }, null, 8, Jt)) : P("v-if", !0)])]),
                    _: 1
                }, 8, ["name", "tiplist"])])
            }
        }
    });
const Kt = L(Ft, [
        ["__scopeId", "data-v-938fabbd"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/activity/Turntable/Detail/index.vue"]
    ]),
    we = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Kt
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Gt = {
        class: "turntable-pointRule"
    },
    Xt = {
        class: "turntable-pointRule-wrap"
    },
    Yt = {
        class: "turntable-pointRule__body"
    },
    Zt = {
        class: "turntable-pointRule__title"
    },
    te = {
        class: "note"
    },
    ee = {
        class: "turntable-pointRule__body"
    },
    ne = {
        class: "turntable-pointRule__title"
    },
    se = {
        class: "note"
    },
    ae = {
        class: "turntable-tips"
    },
    le = {
        class: "turntable-pointRule__body"
    },
    oe = {
        class: "turntable-pointRule__title"
    },
    ie = ["innerHTML"],
    re = {
        key: 0
    },
    ue = S({
        __name: "index",
        setup(v) {
            const {
                getTurntablInfo: p,
                store: d,
                onClick: b,
                bindingTypes: h
            } = x();
            return D(() => {
                p()
            }), (i, r) => {
                const g = $("NavBar"),
                    a = $("svg-icon");
                return c(), _("div", Gt, [u(g, {
                    title: i.$t("activityIntroduce"),
                    placeholder: !1,
                    "left-arrow": "",
                    onClickLeft: n(b)
                }, null, 8, ["title", "onClickLeft"]), t("div", Xt, [t("div", Yt, [t("div", Zt, [t("span", null, [u(a, {
                    name: "eventDescriptionArrow"
                })]), t("span", null, e(i.$t("turntableActivityTime")), 1)]), t("p", te, e(i.$t("turntableStart")), 1)]), t("div", ee, [t("div", ne, [t("span", null, [u(a, {
                    name: "eventDescriptionArrow"
                })]), t("span", null, e(i.$t("validityPeriod")), 1)]), t("p", se, e(i.$t("officialNotice")), 1)]), t("div", ae, e(i.$t("turntableRule")) + "。", 1), t("div", le, [t("div", oe, [t("span", null, [u(a, {
                    name: "eventDescriptionArrow"
                })]), t("span", null, e(i.$t("turntableJoinRule")), 1)]), t("p", {
                    innerHTML: i.$t("turntableSatisfy", [n(d).vipRating.join("、")])
                }, null, 8, ie), [0, -1].includes(n(d).bindingType) ? P("v-if", !0) : (c(), _("p", re, [j(e(i.$t("turntableBind")) + " ", 1), t("span", null, e(n(h)[n(d).bindingType] || ""), 1)])), t("p", null, e(i.$t("turntablePrize")), 1)])])])
            }
        }
    });
const de = L(ue, [
        ["__scopeId", "data-v-5165b274"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/activity/Turntable/Introduce/index.vue"]
    ]),
    Te = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: de
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    ce = {
        class: "turntable-rules"
    },
    _e = {
        class: "turntable-introduce"
    },
    pe = {
        class: "promotion-box__splitBorder"
    },
    ve = {
        class: "promotion-txt"
    },
    be = S({
        __name: "index",
        setup(v) {
            const p = H(),
                {
                    t: d
                } = B(),
                b = C([{
                    title: d("introduceTitle"),
                    content: d("introduceContent")
                }, {
                    title: d("introduceTitle2"),
                    content: d("introduceContent2")
                }, {
                    title: d("introduceTitle3"),
                    content: d("introduceContent3")
                }]);
            return (h, i) => {
                const r = $("NavBar"),
                    g = $("svg-icon");
                return c(), _("div", ce, [u(r, {
                    title: h.$t("firstSaveRule"),
                    placeholder: !1,
                    "left-arrow": "",
                    onClickLeft: i[0] || (i[0] = a => n(p).go(-1))
                }, null, 8, ["title"]), t("div", _e, [(c(!0), _(M, null, z(b.value, (a, f) => (c(), _("div", {
                    class: "promotion-box",
                    key: f
                }, [t("div", pe, [t("span", null, [u(g, {
                    name: "activityRulesBackground"
                }), t("span", null, "0" + e(f + 1), 1)])]), t("div", ve, [t("h3", null, e(a.title), 1), t("p", null, e(a.content), 1)])]))), 128))])])
            }
        }
    });
const he = L(be, [
        ["__scopeId", "data-v-0e3a0a02"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/activity/Turntable/Rules/index.vue"]
    ]),
    ke = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: he
    }, Symbol.toStringTag, {
        value: "Module"
    }));
export {
    we as a, Te as b, ke as c, ye as i
};