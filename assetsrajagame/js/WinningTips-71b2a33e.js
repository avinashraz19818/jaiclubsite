import {
    H as z,
    r as m,
    A as K,
    C as W,
    I as F,
    az as Z,
    J as i,
    an as E,
    R as T,
    au as R,
    M as w,
    O as a,
    K as e,
    Q as n,
    P as I,
    aA as M,
    N,
    ao as B,
    aw as V,
    aB as x,
    aC as ee,
    v as te,
    q as J,
    a0 as Q,
    ax as X,
    X as ne,
    W as se,
    a_ as H
} from "./common.modules-6e40a8be.js";
import {
    c as Y,
    _ as q,
    N as oe,
    A as le,
    bW as U
} from "./page-activity-ActivityDetail-dd640e64.js";
import {
    E as ie
} from "./page-activity-Bonus-fb1756d3.js";
const ae = g => (x("data-v-7f36fe93"), g = g(), ee(), g),
    ue = {
        class: "Betting__Popup-head"
    },
    ce = {
        class: "Betting__Popup-head-title"
    },
    re = {
        class: "Betting__Popup-head-selectName"
    },
    de = {
        class: "Betting__Popup-body"
    },
    ve = {
        class: "Betting__Popup-body-line"
    },
    _e = {
        class: "Betting__Popup-body-line-list"
    },
    pe = ["onClick"],
    me = {
        class: "Betting__Popup-body-line"
    },
    ge = {
        class: "Betting__Popup-body-line-btnL"
    },
    fe = {
        class: "Betting__Popup-body-line"
    },
    ye = ae(() => e("div", null, null, -1)),
    be = {
        class: "Betting__Popup-body-line-list"
    },
    Ce = ["onClick"],
    he = {
        class: "Betting__Popup-body-line"
    },
    ke = {
        class: "Betting__Popup-foot"
    },
    Be = {
        class: "Betting__Popup-foot-s bgcolor"
    },
    Te = {
        class: "Betting__Popup-PreSale"
    },
    $e = {
        class: "Betting__Popup-PreSale-head"
    },
    we = {
        class: "Betting__Popup-PreSale-body"
    },
    Pe = {
        class: "Betting__Popup-PreSale-foot"
    },
    Ie = z({
        __name: "BettingPopup",
        props: {
            currentGame: {
                type: Object,
                default: () => ({})
            },
            selectInfo: {
                type: Object,
                default: () => ({})
            },
            bettingPopupShow: {
                type: Boolean,
                default: m(!1)
            },
            betTypeList: {
                type: Array,
                default: []
            },
            multipleList: {
                type: Array,
                default: () => [1, 5, 10, 20, 50, 100]
            }
        },
        emits: ["update:bettingPopupShow", "update:selectInfo", "clearBetting", "submitBetting"],
        setup(g, {
            emit: A
        }) {
            const _ = g,
                {
                    t: o
                } = K(),
                f = m(!1),
                r = m(!0),
                p = W({
                    get() {
                        return _.bettingPopupShow || !1
                    },
                    set(C) {
                        A("update:bettingPopupShow", C)
                    }
                }),
                S = W(() => {
                    switch (_.selectInfo.selecttype) {
                        case 13:
                            return o("big");
                        case 14:
                            return o("small");
                        case 10:
                            return o("redColor");
                        case 11:
                            return o("greenColor");
                        case 12:
                            return o("purpleColor");
                        default:
                            return _.selectInfo.selecttype
                    }
                }),
                u = W(() => _.currentGame.typeName),
                b = C => {
                    switch (C) {
                        case 1:
                            _.selectInfo.count > 1 && (_.selectInfo.count--, P());
                            break;
                        case 2:
                            _.selectInfo.count++, P();
                            break
                    }
                },
                k = C => {
                    C > 0 && (_.selectInfo.count = parseInt(C), P())
                },
                h = C => {
                    _.selectInfo.count = C, P()
                },
                L = C => {
                    _.selectInfo.coin = C, P()
                },
                y = () => {
                    f.value = !1, r.value = !0
                },
                G = () => {
                    if (_.selectInfo.count == 0) return te(o("bteNoCount"));
                    r.value ? A("submitBetting") : J(o("agreePresaleRules"))
                },
                P = () => {
                    _.selectInfo.allCoin = _.selectInfo.coin * _.selectInfo.count
                };
            return (C, d) => {
                const j = F("van-field"),
                    c = F("van-popup"),
                    D = Z("throttle-click");
                return a(), i(w, null, [E(" 投注内容 begin "), T(c, {
                    show: p.value,
                    "onUpdate:show": d[6] || (d[6] = t => p.value = t),
                    position: "bottom",
                    round: !0,
                    "close-on-click-overlay": !1
                }, {
                    default: R(() => [e("div", {
                        class: B([`Betting__Popup-${g.selectInfo.selecttype}`])
                    }, [e("div", ue, [e("div", ce, n(u.value.replace("<br />", " ")), 1), e("div", re, [e("span", null, n(I(o)("choose")), 1), e("span", null, n(S.value), 1)])]), e("div", de, [e("div", ve, [M(n(I(o)("amount")) + " ", 1), e("div", _e, [(a(!0), i(w, null, N(g.betTypeList, (t, v) => (a(), i("div", {
                        key: v,
                        class: B(["Betting__Popup-body-line-item", {
                            bgcolor: g.selectInfo.coin == t
                        }]),
                        onClick: l => L(t)
                    }, n(t), 11, pe))), 128))])]), e("div", me, [M(n(I(o)("numbers")) + " ", 1), e("div", ge, [e("div", {
                        class: B(["Betting__Popup-btn", {
                            bgcolor: g.selectInfo.count > 0
                        }]),
                        onClick: d[0] || (d[0] = t => b(1))
                    }, "-", 2), T(j, {
                        class: "Betting__Popup-input",
                        modelValue: g.selectInfo.count,
                        "onUpdate:modelValue": d[1] || (d[1] = t => g.selectInfo.count = t),
                        modelModifiers: {
                            number: !0
                        },
                        type: "digit",
                        maxlength: 4,
                        onInput: k
                    }, null, 8, ["modelValue"]), e("div", {
                        class: "Betting__Popup-btn bgcolor",
                        onClick: d[2] || (d[2] = t => b(2))
                    }, "+")])]), e("div", fe, [ye, e("div", be, [(a(!0), i(w, null, N(g.multipleList, (t, v) => (a(), i("div", {
                        key: v,
                        class: B(["Betting__Popup-body-line-item", {
                            bgcolor: g.selectInfo.count == t
                        }]),
                        onClick: l => h(t)
                    }, " X" + n(t), 11, Ce))), 128))])]), e("div", he, [e("span", {
                        class: B(["Betting__Popup-agree", {
                            active: r.value
                        }]),
                        onClick: d[3] || (d[3] = t => r.value = !r.value)
                    }, n(I(o)("agree")), 3), e("span", {
                        onClick: d[4] || (d[4] = t => f.value = !0),
                        class: "Betting__Popup-preSaleShow"
                    }, n(I(o)("presaleRules")), 1)])]), e("div", ke, [e("div", {
                        class: "Betting__Popup-foot-c",
                        onClick: d[5] || (d[5] = t => A("clearBetting"))
                    }, n(I(o)("cancel")), 1), V((a(), i("div", Be, [M(n(I(o)("totalAmount")) + " " + n(I(Y)(g.selectInfo.count * g.selectInfo.coin || 0)), 1)])), [
                        [D, {
                            handler: G,
                            wait: 2e3
                        }]
                    ])])], 2)]),
                    _: 1
                }, 8, ["show"]), E(" 规则弹层 begin"), T(c, {
                    show: f.value,
                    "onUpdate:show": d[7] || (d[7] = t => f.value = t),
                    "close-on-click-overlay": !1,
                    round: ""
                }, {
                    default: R(() => [e("div", Te, [e("div", $e, n(I(o)("presaleRules")), 1), e("div", we, n(C.$t("betPopTXT")), 1), e("div", Pe, [e("div", {
                        class: "Betting__Popup-PreSale-foot-btn",
                        onClick: y
                    }, n(I(o)("iKonw")), 1)])])]),
                    _: 1
                }, 8, ["show"])], 64)
            }
        }
    });
const Ne = q(Ie, [
        ["__scopeId", "data-v-7f36fe93"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/common/BettingPopup.vue"]
    ]),
    Se = {
        class: "Betting__C"
    },
    Ae = {
        class: "Betting__C-mark"
    },
    Le = {
        class: "Betting__C-head"
    },
    We = {
        class: "Betting__C-numC"
    },
    Ge = ["onClick"],
    je = {
        class: "Betting__C-multiple"
    },
    De = ["onClick"],
    Ee = {
        class: "Betting__C-foot"
    },
    Re = z({
        __name: "Betting",
        props: {
            currentInfo: {
                type: Object,
                default: () => ({})
            },
            ProhibitBuyTime: {
                type: Number,
                default: 5
            },
            currentGame: {
                type: Object,
                default: () => ({})
            },
            bettingApiFun: {
                type: Function,
                required: !0
            }
        },
        emits: ["betting", "changeBettingP"],
        setup(g, {
            expose: A,
            emit: _
        }) {
            const o = g,
                f = oe.global.t,
                r = W(() => o.currentGame.betMultiple.split("|")),
                p = m(!1),
                S = m(""),
                u = m({
                    coin: 0,
                    count: r.value[0],
                    allCoin: 0,
                    gametype: 0,
                    typeid: 1,
                    issuenumber: "2020",
                    selecttype: 1
                });
            Q(() => r, () => {
                u.value.count = r.value[0]
            }, {
                deep: !0,
                immediate: !0
            });
            const b = m(null),
                k = m(0),
                h = m(!1),
                L = W(() => (o.currentInfo.passTime < o.ProhibitBuyTime && c(), o.currentInfo.passTime < o.ProhibitBuyTime)),
                y = W(() => o.currentGame.typeID),
                G = W(() => o.currentGame.scope ? o.currentGame.scope.split("|").map(t => Number(t)) : []),
                P = t => {
                    u.value.count = t, C()
                },
                C = () => {
                    u.value.allCoin = u.value.coin * u.value.count
                },
                d = (t, v, l) => {
                    u.value.gametype = l, u.value.selecttype = t, u.value.issuenumber = o.currentInfo.gameNo, u.value.typeid = y.value, u.value.coin = G.value[0], S.value = t, p.value = !0
                },
                j = () => {
                    h.value || (h.value = !0, b.value || (b.value = setInterval(function() {
                        k.value = Math.floor(Math.random() * 11)
                    }, 50)), setTimeout(function() {
                        k.value > 9 && (k.value = 9), clearInterval(b.value), h.value = !1, b.value = null, d(k.value, "color" + k.value, 1)
                    }, 5e3))
                },
                c = () => {
                    p.value && (p.value = !1, u.value.coin = G.value[0], u.value.count = r.value[0], C(), _("changeBettingP", p.value))
                },
                D = async () => {
                    const t = await le(o.bettingApiFun({
                        typeId: u.value.typeid,
                        issuenumber: u.value.issuenumber,
                        amount: u.value.coin,
                        betCount: Number(u.value.count),
                        gameType: u.value.gametype,
                        selectType: u.value.selecttype
                    }));
                    (t == null ? void 0 : t.code) === 0 && (J(f("code" + t.msgCode)), _("betting", u.value.issuenumber), c())
                };
            return A({
                bettingPopupShow: p
            }), (t, v) => (a(), i("div", Se, [V(e("div", Ae, [e("div", null, n(o.currentInfo.time3 || "0"), 1), e("div", null, n(o.currentInfo.time4 || "0"), 1)], 512), [
                [X, L.value]
            ]), e("div", Le, [e("div", {
                class: "Betting__C-head-g",
                onClick: v[0] || (v[0] = l => d(11, "#5CBA47", 0))
            }, n(t.$t("greenColor")), 1), e("div", {
                class: "Betting__C-head-p",
                onClick: v[1] || (v[1] = l => d(12, "#9831E9", 0))
            }, n(t.$t("purpleColor")), 1), e("div", {
                class: "Betting__C-head-r",
                onClick: v[2] || (v[2] = l => d(10, "#FB4E4E", 0))
            }, n(t.$t("redColor")), 1)]), e("div", We, [(a(), i(w, null, N(10, (l, s) => e("div", {
                key: s,
                class: B([k.value == l ? "active" : "", "Betting__C-numC-item" + s]),
                onClick: $ => d(s, "color" + s, 1)
            }, null, 10, Ge)), 64))]), e("div", je, [e("div", {
                class: "Betting__C-multiple-l",
                onClick: j
            }, n(t.$t("randomBet")), 1), (a(!0), i(w, null, N(r.value, (l, s) => (a(), i("div", {
                key: s,
                class: B(["Betting__C-multiple-r", {
                    active: u.value.count == l
                }]),
                onClick: $ => P(l)
            }, " X" + n(l), 11, De))), 128))]), e("div", Ee, [e("div", {
                class: "Betting__C-foot-b",
                onClick: v[3] || (v[3] = l => d(13, "#ffc511", 2))
            }, n(t.$t("big")), 1), e("div", {
                class: "Betting__C-foot-s",
                onClick: v[4] || (v[4] = l => d(14, "#5CBA47", 2))
            }, n(t.$t("small")), 1)]), T(Ne, {
                currentGame: g.currentGame,
                selectInfo: u.value,
                bettingPopupShow: p.value,
                betTypeList: G.value,
                multipleList: r.value,
                onClearBetting: c,
                onSubmitBetting: D
            }, null, 8, ["currentGame", "selectInfo", "bettingPopupShow", "betTypeList", "multipleList"])]))
        }
    });
const ht = q(Re, [
        ["__scopeId", "data-v-4aca9bd1"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Home/AllLotteryGames/WinGo/Betting.vue"]
    ]),
    Me = {
        class: "Trend__C"
    },
    Fe = {
        class: "Trend__C-head"
    },
    Oe = {
        class: "Trend__C-body1"
    },
    Ve = {
        class: "Trend__C-body1-line"
    },
    ze = {
        class: "Trend__C-body1-line lottery"
    },
    qe = {
        key: 0,
        class: "Trend__C-body1-line-num"
    },
    Xe = {
        key: 0,
        class: "Trend__C-body1-line"
    },
    He = {
        class: "Trend__C-body1-line-num"
    },
    Ue = {
        key: 1,
        class: "Trend__C-body1-line"
    },
    Ke = {
        class: "Trend__C-body1-line-num"
    },
    Je = {
        key: 2,
        class: "Trend__C-body1-line"
    },
    Qe = {
        class: "Trend__C-body1-line-num"
    },
    Ye = {
        key: 3,
        class: "Trend__C-body1-line"
    },
    Ze = {
        class: "Trend__C-body1-line-num"
    },
    xe = {
        class: "Trend__C-body2"
    },
    et = ["IssueNumber", "Number", "Colour", "rowId"],
    tt = {
        class: "Trend__C-body2-IssueNumber"
    },
    nt = {
        class: "Trend__C-body2-Num"
    },
    st = ["id"],
    ot = {
        key: 1,
        class: "Trend__C-body2-empty"
    },
    lt = {
        key: 0,
        class: "Trend__C-foot"
    },
    it = {
        class: "Trend__C-foot-page"
    },
    at = z({
        __name: "Trend",
        props: {
            typeid: {
                type: Number,
                required: !0
            },
            listApi: {
                type: Function,
                required: !0
            },
            EmerdApi: {
                type: Function,
                required: !0
            }
        },
        emits: ["changefive"],
        setup(g, {
            expose: A,
            emit: _
        }) {
            const o = g,
                f = m([]),
                r = m([]),
                p = m(),
                S = m(),
                u = m(),
                b = m(),
                k = m(),
                h = m(1),
                L = m(4);

            function y() {
                se(() => {
                    for (let c = 0; c < r.value.length; c++) r.value[c + 1] && G(r.value[c], r.value[c + 1])
                })
            }

            function G(c, D) {
                let t = parseInt(c.number),
                    v = parseInt(D.number);
                var l = document.getElementById("myCanvas" + c.rowId);
                if (l && l.getContext) {
                    var s = l.getContext("2d");
                    s.clearRect(0, 0, l.width, l.height), s.beginPath(), s.moveTo(t == 0 ? 15 : t * 29 + 15, 0), s.lineTo(v == 0 ? 15 : v * 29 + 15, l.height), s.strokeStyle = "red", s.stroke(), s.closePath()
                }
            }
            const P = () => {
                    h.value--, j()
                },
                C = () => {
                    h.value++, j()
                },
                d = async (c = !1) => {
                    if (o.typeid == null) return;
                    c && (h.value = 1, j(c));
                    const [D, t] = await U(o.EmerdApi({
                        typeId: o.typeid
                    }));
                    if (t.length) {
                        const v = Object.keys(t[0]).filter(l => l.startsWith("number_"));
                        f.value = t.map(l => {
                            const s = {
                                list: []
                            };
                            return s.type = l.type, s.list = [], v.forEach($ => {
                                s.list.push(l[$])
                            }), s
                        })
                    }
                    p.value = f.value[0], S.value = f.value[1], u.value = f.value[2], b.value = f.value[3], k.value = f.value[4]
                },
                j = async (c = !1) => {
                    var v;
                    if (o.typeid == null) return;
                    c && (h.value = 1);
                    const [D, t] = await U(o.listApi({
                        pageSize: 10,
                        pageNo: h.value,
                        typeId: o.typeid
                    }));
                    if (t.list ? r.value = t.list.map((l, s) => (l.rowId = s, l)) || [] : t.data.gameslist && (r.value = t.data.gameslist.map((l, s) => (l.rowId = s, l)) || []), L.value = t.totalPage, c) {
                        const l = ((v = t.data) == null ? void 0 : v.gameslist) || t.list || [];
                        _("changefive", l.slice(0, 5).map(s => s.number))
                    }
                    y()
                };
            return A({
                getData: d
            }), ne(() => {
                d(), j()
            }), (c, D) => {
                const t = F("van-col"),
                    v = F("van-row"),
                    l = F("van-icon");
                return a(), i("div", Me, [e("div", Fe, [T(v, null, {
                    default: R(() => [T(t, {
                        span: "8"
                    }, {
                        default: R(() => [M(n(c.$t("betIssue")), 1)]),
                        _: 1
                    }), T(t, {
                        span: "16"
                    }, {
                        default: R(() => [M(n(c.$t("number")), 1)]),
                        _: 1
                    })]),
                    _: 1
                })]), e("div", Oe, [e("div", Ve, n(c.$t("trendDesc1")), 1), e("div", ze, [e("div", null, n(c.$t("trendDesc2")), 1), p.value ? (a(), i("div", qe, [(a(), i(w, null, N(10, s => e("div", {
                    key: s
                }, n(s - 1), 1)), 64))])) : E("v-if", !0)]), b.value && b.value.type == 2 ? (a(), i("div", Xe, [e("div", null, n(c.$t("trendDesc3")), 1), e("div", He, [(a(!0), i(w, null, N(b.value.list, (s, $) => (a(), i("div", {
                    key: "4" + $
                }, n(s), 1))), 128))])])) : E("v-if", !0), S.value && S.value.type == 4 ? (a(), i("div", Ue, [e("div", null, n(c.$t("trendDesc4")), 1), e("div", Ke, [(a(!0), i(w, null, N(S.value.list, (s, $) => (a(), i("div", {
                    key: "2" + $
                }, n(s), 1))), 128))])])) : E("v-if", !0), k.value && k.value.type == 1 ? (a(), i("div", Je, [e("div", null, n(c.$t("trendDesc5")), 1), e("div", Qe, [(a(!0), i(w, null, N(k.value.list, (s, $) => (a(), i("div", {
                    key: "5" + $
                }, n(s), 1))), 128))])])) : E("v-if", !0), u.value && u.value.type == 3 ? (a(), i("div", Ye, [e("div", null, n(c.$t("trendDesc6")), 1), e("div", Ze, [(a(!0), i(w, null, N(u.value.list, (s, $) => (a(), i("div", {
                    key: "3" + $
                }, n(s), 1))), 128))])])) : E("v-if", !0)]), e("div", xe, [r.value.length ? (a(!0), i(w, {
                    key: 0
                }, N(r.value, (s, $) => (a(), i("div", {
                    key: $,
                    IssueNumber: s.issueNumber,
                    Number: s.number,
                    Colour: s.colour,
                    rowId: s.rowId
                }, [T(v, null, {
                    default: R(() => [T(t, {
                        span: "9"
                    }, {
                        default: R(() => [e("div", tt, n(s.issueNumber), 1)]),
                        _: 2
                    }, 1024), T(t, {
                        span: "15"
                    }, {
                        default: R(() => [e("div", nt, [e("canvas", {
                            canvas: "",
                            id: "myCanvas" + s.rowId,
                            ref_for: !0,
                            ref: "canvas",
                            class: "line-canvas"
                        }, null, 8, st), (a(), i(w, null, N(10, O => e("div", {
                            class: B(["Trend__C-body2-Num-item", Number(s.number) == O - 1 ? "action" + (O - 1) : ""]),
                            key: O
                        }, n(O - 1), 3)), 64)), e("div", {
                            class: B(["Trend__C-body2-Num-BS", {
                                isB: Number(s.number) > 4
                            }])
                        }, n(Number(s.number) > 4 ? "B" : "S"), 3)])]),
                        _: 2
                    }, 1024)]),
                    _: 2
                }, 1024)], 8, et))), 128)) : (a(), i("div", ot, [T(ie)]))]), r.value.length ? (a(), i("div", lt, [e("div", {
                    class: B(["Trend__C-foot-previous", {
                        disabled: h.value <= 1
                    }]),
                    onClick: P
                }, [T(l, {
                    name: "arrow-left",
                    class: "Trend__C-icon",
                    size: "20"
                })], 2), e("div", it, n(h.value) + "/" + n(L.value), 1), e("div", {
                    class: B(["Trend__C-foot-next", {
                        disabled: h.value >= L.value
                    }]),
                    onClick: C
                }, [T(l, {
                    name: "arrow",
                    class: "Trend__C-icon",
                    size: "20"
                })], 2)])) : E("v-if", !0)])
            }
        }
    });
const kt = q(at, [
        ["__scopeId", "data-v-d485a39d"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Home/AllLotteryGames/WinGo/Trend.vue"]
    ]),
    ut = {
        key: 1,
        class: "WinningTip__C-body-l1"
    },
    ct = {
        class: "WinningNum"
    },
    rt = {
        class: "WinningTip__C-body-l3"
    },
    dt = {
        key: 0,
        class: "isLose"
    },
    vt = {
        class: "head"
    },
    _t = {
        class: "bonus"
    },
    pt = {
        class: "gameDetail"
    },
    mt = {
        class: "WinningTip__C-body-l4"
    },
    gt = ["onClick"],
    ft = z({
        __name: "WinningTips",
        setup(g, {
            expose: A
        }) {
            const {
                t: _
            } = K(), o = W(() => p.value[0] ? p.value[0].state == 0 : !1), f = W(() => p.value[0] || {}), r = m(!1), p = m([]), S = m({
                red: _("winColor1"),
                green: _("winColor2"),
                "red,violet": _("winColor3"),
                "green,violet": _("winColor4"),
                violet: _("winColor5")
            });
            let u = m();
            const b = () => {
                clearTimeout(u.value), p.value.shift(), r.value && p.value.length && (u.value = setTimeout(() => {
                    b()
                }, 1e3 * 3))
            };
            Q(() => p.value.length, y => {
                y ? document.body.style.overflow = "hidden" : document.body.style.overflow = ""
            });
            const k = () => {
                    r.value = !r.value, console.log("clickThreeS"), r.value ? u.value = setTimeout(() => {
                        b()
                    }, 1e3 * 3) : clearTimeout(u.value)
                },
                h = y => {
                    p.value.push(...y), console.log("tipList.value", p.value), r.value && (u.value = setTimeout(() => {
                        b()
                    }, 1e3 * 3))
                },
                L = () => {
                    p.value = []
                };
            return A({
                showMark: h
            }), (y, G) => {
                const P = F("van-icon");
                return V((a(), i("div", {
                    class: "WinningTip__C",
                    onClick: b
                }, [e("div", {
                    class: B(["WinningTip__C-body", {
                        isL: o.value
                    }])
                }, [o.value ? (a(), i("div", {
                    key: 0,
                    class: B(["WinningTip__C-body-l1", {
                        isL: o.value
                    }])
                }, n(y.$t("k3WarningTip1")), 3)) : (a(), i("div", ut, n(y.$t("k3WarningTip2")), 1)), e("div", {
                    class: B(["WinningTip__C-body-l2", [`type${f.value.number}`]])
                }, [M(n(y.$t("winTips3")) + " ", 1), e("div", null, n(S.value[f.value.colour]), 1), e("div", ct, n(f.value.number), 1), e("div", null, n(f.value.number > 4 ? y.$t("big") : y.$t("small")), 1)], 2), e("div", rt, [o.value ? (a(), i("div", dt, n(y.$t("winTips4")), 1)) : (a(), i(w, {
                    key: 1
                }, [e("div", vt, n(y.$t("winTips5")), 1), e("div", _t, n(I(Y)(Number(f.value.winAmount))), 1)], 64)), e("div", pt, n(y.$t("winTips6")) + n(f.value.typeName) + " " + n(f.value.issueNumber), 1)]), e("div", mt, [e("div", {
                    class: B(["acitveBtn", {
                        active: r.value
                    }]),
                    onClick: H(k, ["stop"])
                }, null, 10, gt), M(" " + n(y.$t("autoShutOff3s")), 1)]), e("div", {
                    class: "closeBtn",
                    onClick: L
                }), V(T(P, {
                    name: "arrow",
                    color: "#fff",
                    size: "30px",
                    class: "arrowBtn",
                    onClick: H(b, ["stop"])
                }, null, 8, ["onClick"]), [
                    [X, p.value.length > 1]
                ])], 2)], 512)), [
                    [X, p.value.length]
                ])
            }
        }
    });
const Bt = q(ft, [
    ["__scopeId", "data-v-e44179e3"],
    ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/common/WinningTips.vue"]
]);
export {
    ht as B, kt as T, Bt as W
};