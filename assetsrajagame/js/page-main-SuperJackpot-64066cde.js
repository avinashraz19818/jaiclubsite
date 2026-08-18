import {
    H as N,
    T as P,
    I as f,
    az as O,
    J as u,
    R as c,
    P as t,
    K as e,
    Q as s,
    ao as D,
    an as b,
    au as g,
    $ as j,
    O as l,
    M as B,
    N as I,
    aA as y,
    aw as M,
    at as L,
    aB as U,
    aC as q,
    D as K,
    r as W,
    B as H
} from "./common.modules-6e40a8be.js";
import {
    y as Y,
    cw as E,
    c as C,
    cx as Z,
    _ as z,
    b as J,
    aL as ee,
    cy as se
} from "./page-activity-ActivityDetail-dd640e64.js";
import {
    D as te
} from "./page-activity-Championship-a8f79f5a.js";
import {
    L as Q,
    E as oe
} from "./page-activity-Bonus-fb1756d3.js";
const ne = p => (U("data-v-6243ef37"), p = p(), q(), p),
    ie = {
        class: "Xg-page"
    },
    ae = {
        class: "Xg-info"
    },
    le = {
        class: "tit"
    },
    re = {
        class: "tip"
    },
    ce = {
        class: "txt"
    },
    de = {
        class: "Xg-page-wrap"
    },
    ue = {
        class: "tab"
    },
    _e = {
        class: "Xg-list"
    },
    pe = {
        class: "header c-row c-row-between"
    },
    ve = {
        class: "time"
    },
    me = {
        key: 0,
        class: "red"
    },
    ge = {
        class: "c-row body c-row-middle"
    },
    $e = {
        class: "img"
    },
    he = {
        class: "info"
    },
    we = {
        class: "name"
    },
    ye = {
        class: "lab"
    },
    ke = ne(() => e("div", {
        class: "line"
    }, null, -1)),
    be = {
        class: "numbox"
    },
    fe = {
        class: "citem"
    },
    Re = {
        class: "num"
    },
    Ce = {
        class: "txt"
    },
    Se = {
        class: "citem"
    },
    Ae = {
        class: "num red"
    },
    Te = {
        class: "txt"
    },
    je = {
        class: "box"
    },
    Le = {
        class: "Laundry-Con"
    },
    Ne = {
        key: 0,
        class: "Laundry-Con_tip"
    },
    Pe = {
        key: 1,
        class: "Laundry-Con_tip"
    },
    Be = {
        key: 2
    },
    Ie = N({
        __name: "index",
        setup(p) {
            const {
                getRewardValidityTime: R
            } = Y(), {
                goRule: m,
                goStar: $,
                RewardsRecordPageList: d,
                listRef: _,
                DialogShow: h,
                pageQuery: a,
                recivedAll: i,
                isRecived: w,
                onLaundy: k,
                onRecived: v,
                goBack: S,
                onRecivedAll: X
            } = E(), V = P();
            return (n, r) => {
                const G = f("NavBar"),
                    A = f("svg-icon"),
                    T = f("van-button"),
                    F = O("lazy");
                return l(), u("div", ie, [c(G, {
                    title: n.$t("superjackpot"),
                    "left-arrow": "",
                    onClickLeft: t(S)
                }, null, 8, ["title", "onClickLeft"]), e("div", ae, [e("div", null, [e("h3", le, s(n.$t("superjackpot")), 1), e("p", re, s(n.$t("tip") + n.$t("txt")), 1), e("p", ce, s(n.$t("superJackpotTxt", [t(R)])), 1)])]), e("div", de, [e("div", {
                    class: D(["receive-all", {
                        "no-receive": t(w)
                    }]),
                    onClick: r[0] || (r[0] = (...o) => t(X) && t(X)(...o))
                }, [c(A, {
                    class: "icon",
                    name: "super_no"
                }), b(` <svg-icon class="icon" v-else  name='super_1' /> `), e("span", null, s(n.$t("receiveAll")), 1)], 2), e("ul", ue, [e("li", {
                    class: "tab-item",
                    onClick: r[1] || (r[1] = (...o) => t(m) && t(m)(...o))
                }, [c(A, {
                    name: "rule"
                }), e("span", null, s(n.$t("ruleillustrate")), 1)]), e("li", {
                    class: "tab-item",
                    onClick: r[2] || (r[2] = (...o) => t($) && t($)(...o))
                }, [c(A, {
                    name: "winningStar"
                }), e("span", null, s(n.$t("winningstar")), 1)])]), b(" 列表 "), c(Q, {
                    api: t(Z),
                    list: t(d),
                    "onUpdate:list": r[3] || (r[3] = o => j(d) ? d.value = o : null),
                    "page-query": t(a),
                    "onUpdate:pageQuery": r[4] || (r[4] = o => j(a) ? a.value = o : null),
                    ref_key: "listRef",
                    ref: _
                }, {
                    content: g(() => [e("div", _e, [(l(!0), u(B, null, I(t(d), (o, x) => (l(), u("div", {
                        class: "item m-b-20",
                        key: x
                    }, [e("div", pe, [e("div", {
                        class: D(["tit", {
                            action: o.isReceive == 0,
                            action2: o.isReceive == 2
                        }])
                    }, s(o.isReceive == 1 ? n.$t("received") : o.isReceive == 2 ? n.$t("rewardExpired") : n.$t("unaccalimed")), 3), e("div", ve, [e("div", null, s(o.createTime), 1), o.expirationFormatTime ? (l(), u("div", me, [y(s(o.expirationFormatTime), 1), e("span", null, s(n.$t("expiredTime")), 1)])) : b("v-if", !0)])]), e("div", ge, [b(` <img class="img" :src="require('@/assets/images/game/1.png')" /> `), M(e("img", $e, null, 512), [
                        [F, o.imgUrl]
                    ]), e("div", he, [e("p", we, s(o.gameName), 1), e("p", ye, [e("span", null, s(o.orderNo), 1)])])]), ke, e("div", be, [e("div", fe, [e("p", Re, s(o.multiple) + "X", 1), e("span", Ce, s(n.$t("Winningmultiple")), 1)]), e("div", Se, [e("p", Ae, s(t(C)(o.bonusAmount)), 1), e("span", Te, s(n.$t("Additionalrewards")), 1)])]), e("div", je, [o.isReceive === 0 ? (l(), L(T, {
                        key: 0,
                        class: "Xg-btn",
                        round: "",
                        type: "primary",
                        block: "",
                        onClick: $s => t(v)(o.orderId)
                    }, {
                        default: g(() => [y(s(n.$t("receive")), 1)]),
                        _: 2
                    }, 1032, ["onClick"])) : o.isReceive === 1 ? (l(), L(T, {
                        key: 1,
                        class: "Xg-btn-received",
                        round: "",
                        type: "primary",
                        block: ""
                    }, {
                        default: g(() => [y(s(n.$t("received")), 1)]),
                        _: 1
                    })) : (l(), L(T, {
                        key: 2,
                        class: "Xg-btn-expired",
                        round: "",
                        block: ""
                    }, {
                        default: g(() => [y(s(n.$t("rewardExpiredTime")), 1)]),
                        _: 1
                    }))])]))), 128))])]),
                    empty: g(() => [c(oe, null, {
                        text: g(() => [e("p", null, s(n.$t("notAmegaJackpot")), 1)]),
                        _: 1
                    })]),
                    _: 1
                }, 8, ["api", "list", "page-query"]), e("div", {
                    class: "go-bet",
                    onClick: r[5] || (r[5] = o => t(V).push("/"))
                }, s(n.$t("goBetting")), 1)]), c(te, {
                    show: t(h),
                    "onUpdate:show": r[6] || (r[6] = o => j(h) ? h.value = o : null),
                    "img-url": "succeed",
                    onConfirm: t(k),
                    "show-cancel-btn": !1,
                    confirmText: "OK",
                    title: n.$t("succTip1")
                }, {
                    content: g(() => [e("div", Le, [t(i).type == -1 ? (l(), u("div", Ne, s(n.$t("succTip2")), 1)) : (l(), u("div", Pe, s(n.$t("receiveAllSuccess")), 1)), t(i).type == 1 ? (l(), u("ul", Be, [e("li", null, [e("h3", null, s(t(i).orderCount), 1), e("p", null, s(n.$t("awardCount")), 1)]), e("li", null, [e("h3", null, s(t(C)(t(i).totalReceiveAmount)), 1), e("p", null, s(n.$t("awardAmount")), 1)])])) : b("v-if", !0)])]),
                    _: 1
                }, 8, ["show", "onConfirm", "title"])])
            }
        }
    });
const ze = z(Ie, [
        ["__scopeId", "data-v-6243ef37"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/main/SuperJackpot/index.vue"]
    ]),
    bs = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: ze
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Xe = {
        class: "jackpot-rule"
    },
    De = {
        class: "rule-bannerMain"
    },
    Je = {
        class: "rule-content"
    },
    Oe = {
        class: "rule-content-top"
    },
    Me = {
        class: "rule-content-top-right"
    },
    Ue = {
        class: "rule-content-tip"
    },
    qe = {
        class: "jackpot-rule-wrap"
    },
    Ee = {
        class: "title"
    },
    Qe = {
        class: "table-container"
    },
    Ve = {
        class: "table-title"
    },
    Ge = {
        class: "jackpot-rule-owener"
    },
    Fe = N({
        __name: "index",
        setup(p) {
            const R = P(),
                {
                    getRuleList: m,
                    ruleList: $,
                    gotoCustom: d
                } = E(),
                _ = sessionStorage.getItem("dollarSign"),
                h = a => {
                    const [i, w] = a.split("-");
                    return `${i}X-${w}X`
                };
            return K(() => m()), (a, i) => {
                const w = f("NavBar"),
                    k = f("svg-icon");
                return l(), u("div", Xe, [c(w, {
                    title: a.$t("ruleillustrate"),
                    "left-arrow": "",
                    onClickLeft: i[0] || (i[0] = v => t(R).go(-1))
                }, null, 8, ["title"]), e("div", De, [e("div", Je, [e("div", Oe, [e("div", Me, [e("h3", null, s(a.$t("superjackpot")), 1), e("p", null, s(a.$t("ruleillustrate1")), 1)])]), e("div", Ue, [c(k, {
                    name: "warningTriangle"
                }), e("p", null, s(a.$t("ruleillustrate2")), 1)])])]), e("div", qe, [e("div", Ee, [c(k, {
                    name: "superJackpotRule"
                }), y(" " + s(a.$t("winTips5")), 1)]), e("div", Qe, [e("div", Ve, [e("div", null, s(a.$t("winningrate")), 1), e("div", null, s(a.$t("betAmounts")), 1), e("div", null, s(a.$t("winTips5")), 1)]), (l(!0), u(B, null, I(t($), (v, S) => (l(), u("div", {
                    class: "table-content",
                    key: S
                }, [e("div", null, s(h(v.multipleName)), 1), e("div", null, s(t(_)) + s(v.betAmountName.split("-")[0] + "-" + t(_) + v.betAmountName.split("-")[1]), 1), e("div", null, s(t(C)(v.awardAmount)), 1)]))), 128))]), e("div", Ge, [c(k, {
                    name: "rightTriangle"
                }), y(" " + s(a.$t("ruleillustaate3")), 1)]), e("div", {
                    class: "jackpot-rule-custom",
                    onClick: i[1] || (i[1] = (...v) => t(d) && t(d)(...v))
                }, [b(` <img :src="getIconsPublic('svg', 'serverIcon', 'svg')"> `), c(k, {
                    name: "customerPublic"
                }), y(" " + s(a.$t("withdrawDialogDesc5")), 1)])])])
            }
        }
    });
const xe = z(Fe, [
        ["__scopeId", "data-v-bc9939e5"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/main/SuperJackpot/rule/index.vue"]
    ]),
    fs = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: xe
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Ke = p => (U("data-v-7c5c25a2"), p = p(), q(), p),
    We = {
        class: "jackpot-star"
    },
    He = {
        class: "jackpot-star-list"
    },
    Ye = {
        class: "starheader"
    },
    Ze = ["data-img"],
    es = {
        class: "nickname"
    },
    ss = Ke(() => e("div", {
        class: "solidline"
    }, null, -1)),
    ts = {
        class: "starcontent"
    },
    os = {
        class: "rowcontent"
    },
    ns = {
        class: "label"
    },
    is = {
        class: "name"
    },
    as = {
        class: "rowcontent"
    },
    ls = {
        class: "label"
    },
    rs = {
        class: "multiple"
    },
    cs = {
        class: "rowcontent"
    },
    ds = {
        class: "label"
    },
    us = {
        class: "money"
    },
    _s = {
        class: "rowcontent"
    },
    ps = {
        class: "label"
    },
    vs = {
        class: "time"
    },
    ms = N({
        __name: "index",
        setup(p) {
            const R = P(),
                m = W([]),
                $ = H({
                    pageSize: 10,
                    isAll: !0
                });
            return (d, _) => {
                const h = f("NavBar"),
                    a = O("lazy");
                return l(), u("div", We, [c(h, {
                    title: d.$t("winningstar"),
                    "left-arrow": "",
                    onClickLeft: _[0] || (_[0] = i => t(R).go(-1))
                }, null, 8, ["title"]), c(Q, {
                    api: t(se),
                    list: m.value,
                    "onUpdate:list": _[1] || (_[1] = i => m.value = i),
                    "page-query": $,
                    "onUpdate:pageQuery": _[2] || (_[2] = i => $ = i)
                }, {
                    content: g(() => [e("div", He, [(l(!0), u(B, null, I(m.value, (i, w) => (l(), u("div", {
                        class: "star-item",
                        key: w
                    }, [e("div", Ye, [M(e("img", {
                        "data-img": t(J)("main/Avatar", "1")
                    }, null, 8, Ze), [
                        [a, t(J)("main/Avatar", i.userPhoto)]
                    ]), e("div", es, s(t(ee)(i.userName)), 1)]), ss, e("div", ts, [e("div", os, [e("div", ns, s(d.$t("gamename")), 1), e("div", is, s(i.gameName), 1)]), e("div", as, [e("div", ls, s(d.$t("Winningmultiple")), 1), e("div", rs, s(i.multiple + "X"), 1)]), e("div", cs, [e("div", ds, s(d.$t("winTips5")), 1), e("div", us, s(t(C)(i.bonusAmount)), 1)]), e("div", _s, [e("div", ps, s(d.$t("winningtime")), 1), e("div", vs, s(i.createTime), 1)])])]))), 128))])]),
                    _: 1
                }, 8, ["api", "list", "page-query"])])
            }
        }
    });
const gs = z(ms, [
        ["__scopeId", "data-v-7c5c25a2"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/main/SuperJackpot/star/index.vue"]
    ]),
    Rs = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: gs
    }, Symbol.toStringTag, {
        value: "Module"
    }));
export {
    fs as a, Rs as b, bs as i
};