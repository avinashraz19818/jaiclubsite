import {
    H as J,
    r as g,
    C as oe,
    I as F,
    J as o,
    K as e,
    R as b,
    au as O,
    P as l,
    O as t,
    M as R,
    N as X,
    at as Y,
    an as $,
    ao as T,
    Q as n,
    a$ as _e,
    b0 as he,
    aA as D,
    bd as ie,
    T as Z,
    A as ge,
    a6 as re,
    B as $e,
    D as ce,
    az as de,
    aw as U,
    aB as fe,
    aC as ye,
    ax as we,
    W as ke
} from "./common.modules-6e40a8be.js";
import {
    y as Te,
    A as W,
    d7 as me,
    b as I,
    _ as K,
    a4 as L,
    g as A,
    c as M,
    d8 as Ve,
    d9 as be,
    da as Ce,
    bP as G,
    bQ as x,
    d6 as Se,
    G as Ie,
    cc as Re
} from "./page-activity-ActivityDetail-dd640e64.js";
import {
    E as Ae
} from "./page-activity-Bonus-fb1756d3.js";
const De = {
        class: "vip-content-card"
    },
    Ee = {
        class: "vip-content-card-item"
    },
    Me = {
        class: "itemInfo-right"
    },
    Ne = ["src"],
    Pe = {
        class: "itemInfo-head"
    },
    He = ["src"],
    Ue = ["src"],
    Fe = {
        class: "bgg"
    },
    We = ["innerHTML"],
    Be = {
        class: "itemInfo-bottom mt50"
    },
    je = {
        class: "itemInfo-right"
    },
    ze = ["src"],
    Ge = {
        class: "itemInfo-head"
    },
    xe = ["src"],
    Oe = ["src"],
    Xe = {
        class: "bgg"
    },
    Je = ["innerHTML"],
    Qe = {
        class: "mb8"
    },
    qe = {
        class: "itemInfo-bottom"
    },
    Ke = {
        class: "first"
    },
    Ye = {
        class: "left"
    },
    Ze = {
        class: "right"
    },
    Le = ["innerHTML"],
    es = {
        class: "itemInfo-right"
    },
    ss = ["src"],
    ns = {
        class: "itemInfo-head"
    },
    as = ["src"],
    ls = ["src"],
    ts = {
        class: "mb30"
    },
    os = ["innerHTML"],
    is = {
        class: "itemInfo-bottom"
    },
    rs = J({
        __name: "VipCard",
        props: {
            haspermission: {
                type: Boolean,
                default: () => !0
            }
        },
        emits: ["changeLevel"],
        setup(S, {
            expose: E,
            emit: c
        }) {
            const k = g(0);
            let m = {
                    1: "#748AAA",
                    2: "#D67D26",
                    3: "#F05C5C",
                    4: "#32B6E8",
                    5: "#EA6ACA",
                    6: "#1EB18B",
                    7: "#1B9458",
                    8: "#3470E6",
                    9: "#8038F5",
                    10: "#EF7B27"
                },
                h = g();

            function C(a) {
                h = a
            }
            const f = g(!0),
                _ = a => {
                    f.value || c("changeLevel", i.value[a.activeIndex].id)
                },
                i = g([]);
            async function r() {
                var w;
                const a = await W(me());
                if (a) {
                    i.value = a == null ? void 0 : a.data;
                    let u = i.value.findIndex(N => N.id == k.value);
                    h.slideTo(u == -1 ? 0 : u);
                    let s = i.value.length > 0 ? (w = i.value[0]) == null ? void 0 : w.amount : 1e3;
                    sessionStorage.setItem("vipAmount", s)
                }
                f.value = !1
            }

            function d(a, w) {
                return !w || !w ? 0 : a > w ? 100 : Math.round(a / w * 1e4) / 100
            }

            function v(a, w) {
                return a > w ? w : a
            }
            const y = oe(() => Te().getDollarSign);
            return E({
                getVipUserLevelDetail: r,
                level: k
            }), (a, w) => {
                const u = F("van-progress");
                return t(), o("div", De, [e("div", Ee, [b(l(he), {
                    class: "my-swipe",
                    slidesPerView: "auto",
                    centeredSlides: !0,
                    "space-between": 20,
                    onSlideChangeTransitionEnd: _,
                    onSwiper: C
                }, {
                    default: O(() => [(t(!0), o(R, null, X(i.value, s => (t(), Y(l(_e), {
                        class: T(`itemInfo level${s.id}`),
                        key: s.id
                    }, {
                        default: O(() => [$("status:2 已达成"), (s == null ? void 0 : s.status) == 2 && s.id != k.value ? (t(), o(R, {
                            key: 0
                        }, [e("div", Me, [e("img", {
                            src: l(I)("vip/swiper/logo", `${s.id}`)
                        }, null, 8, Ne)]), e("div", Pe, [e("div", null, [e("img", {
                            src: l(I)("vip/swiper/crown", `${s.id!=1?2:s.id}`)
                        }, null, 8, He), e("h1", {
                            class: T(`level${s.id!=1?2:s.id}`)
                        }, n(s.vipName), 3), e("img", {
                            src: l(I)("vip/swiper", "HaveReached")
                        }, null, 8, Ue), e("span", Fe, n(a.$t("achieved")), 1)]), e("div", {
                            class: T(["border", `level${s.id}`])
                        }, [e("p", {
                            innerHTML: a.$t("vipTip1", [s.id, s.id])
                        }, null, 8, We)], 2)]), e("div", Be, [s.upgradeStatus == 2 ? (t(), o("h2", {
                            key: 0,
                            class: T(`level${s.id}`)
                        }, n(a.$t("vipTip3", [s.id])), 3)) : (t(), o("h2", {
                            key: 1,
                            class: T(`level${s.id}`)
                        }, n(a.$t("vipTip14", [s.id])), 3))])], 64)) : $("v-if", !0), (s == null ? void 0 : s.id) == k.value ? (t(), o(R, {
                            key: 1
                        }, [e("div", je, [e("img", {
                            src: l(I)("vip/swiper/logo", `${s.id}`)
                        }, null, 8, ze)]), e("div", Ge, [e("div", null, [e("img", {
                            src: l(I)("vip/swiper/crown", `${s.id!=1?2:s.id}`)
                        }, null, 8, xe), e("h1", {
                            class: T(`level${s.id!=1?2:s.id}`)
                        }, n(s.vipName), 3), e("img", {
                            src: l(I)("vip/swiper", "HaveReached")
                        }, null, 8, Oe), e("span", Xe, n(a.$t("achieved")), 1)]), e("div", {
                            class: T(["border mb25", `level${s.id}`])
                        }, [e("p", {
                            innerHTML: a.$t("vipTip1", [s.id, s.id])
                        }, null, 8, Je)], 2), e("div", Qe, n(a.$t("vipcondition")), 1)]), e("div", qe, [e("div", Ke, [e("div", Ye, [e("span", {
                            class: T(`level level${s.id}`)
                        }, n(S.haspermission ? v(s.relegationExp, s.relegation) : 0) + "/" + n(s.relegation), 3)]), e("p", Ze, n(a.$t("completed1", [d(S.haspermission ? v(s.relegationExp, s.relegation) : 0, s.relegation)])), 1)]), e("div", null, [b(u, {
                            class: T(`level${s.id}`),
                            percentage: d(S.haspermission ? v(s.relegationExp, s.relegation) : 0, s.relegation),
                            "stroke-width": "8",
                            color: "linear-gradient(180deg, #FFFCE7 0%, #FFC821 100%)",
                            "track-color": l(m)[s.id],
                            "show-pivot": !1
                        }, null, 8, ["class", "percentage", "track-color"])]), e("div", null, [e("span", {
                            innerHTML: a.$t("vipTip2", [s.deductExp])
                        }, null, 8, Le)])])], 64)) : $("v-if", !0), $("status:1 未解锁"), (s == null ? void 0 : s.status) == 1 && (s == null ? void 0 : s.id) != k.value ? (t(), o(R, {
                            key: 2
                        }, [e("div", es, [e("img", {
                            src: l(I)("vip/swiper/logo", `${s.id}`)
                        }, null, 8, ss)]), e("div", ns, [e("div", null, [e("img", {
                            src: l(I)("vip/swiper/crown", `${s.id!=1?2:s.id}`)
                        }, null, 8, as), e("h1", {
                            class: T(`level${s.id!=1?2:s.id}`)
                        }, n(s.vipName), 3), e("img", {
                            src: l(I)("vip/swiper", "ununlocked")
                        }, null, 8, ls), e("span", null, n(a.$t("notUnlocked")), 1)]), e("div", ts, [e("p", {
                            innerHTML: a.$t("experience", [s.id, s.upgrade - s.currentExp])
                        }, null, 8, os)]), e("div", {
                            class: T(["border", `level${s.id}`])
                        }, n(a.$t("experience1", [y.value, s.amount])), 3)]), e("div", is, [e("p", null, n(s.vipName), 1), e("div", null, [b(u, {
                            class: T(`level${s.id}`),
                            percentage: d(S.haspermission ? s.currentExp : 0, s.upgrade),
                            "stroke-width": "8",
                            color: "linear-gradient(180deg, #FFFCE7 0%, #FFC821 100%)",
                            "track-color": l(m)[s.id],
                            "show-pivot": !1
                        }, null, 8, ["class", "percentage", "track-color"])]), e("div", null, [e("span", {
                            class: T(`level level${s.id}`)
                        }, n(S.haspermission ? s.currentExp : 0) + "/" + n(s.upgrade), 3), e("span", null, n(a.$t("upgrade", [s.upgrade])), 1)])])], 64)) : $("v-if", !0)]),
                        _: 2
                    }, 1032, ["class"]))), 128))]),
                    _: 1
                })])])
            }
        }
    });
const cs = K(rs, [
        ["__scopeId", "data-v-31cfa30d"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Vip/VipCard.vue"]
    ]),
    ds = {
        class: "vip-content-weal"
    },
    vs = {
        key: 0,
        class: "vip-content-weal-head ar-1px-b"
    },
    ps = ["src"],
    us = {
        key: 0
    },
    _s = {
        key: 1
    },
    hs = {
        key: 0
    },
    gs = ["src"],
    $s = {
        key: 1
    },
    fs = {
        class: "max"
    },
    ys = J({
        __name: "Weal",
        setup(S, {
            expose: E
        }) {
            const {
                setLoading: c
            } = L(), k = g(0), m = oe(() => k.value == 0 ? 1 : k.value), h = g([]);
            async function C(_) {
                c(!0);
                const i = await W(Ve({
                    vipLevel: _ == 0 ? 1 : _
                }));
                i && (h.value = i.data.filter(r => r.id > 2 && r.rate > 0 || r.id <= 2)), c(!1)
            }
            const f = _ => [1, 2].includes(_.id) && _.balance === 0 && _.integral === 0;
            return E({
                getListVipLevel: C,
                level: k
            }), (_, i) => {
                const r = F("svg-icon");
                return t(), o("div", ds, [b(ie, {
                    mode: "out-in"
                }, {
                    default: O(() => [(t(), o("div", {
                        class: "slide",
                        key: k.value
                    }, [h.value.length ? (t(), o("div", vs, [b(r, {
                        name: "diamond"
                    }), e("h1", null, "VIP" + n(m.value) + " " + n(_.$t("wealTXT1")), 1)])) : $("v-if", !0), (t(!0), o(R, null, X(h.value, (d, v) => (t(), o("div", {
                        class: T(`${f(d)?"isShow":"vip-content-weal-con"}`),
                        key: v
                    }, [e("div", null, [e("img", {
                        src: l(A)("main/weal", `${d.id}`)
                    }, null, 8, ps)]), e("div", null, [d.id != 3 ? (t(), o("h2", us, n(_.$t(`wealName${d.id}`)), 1)) : (t(), o("h2", _s, n(_.$t(`wealName${d.id}_1`)), 1)), e("span", null, n(_.$t(`wealDescription${d.id}`)), 1)]), d.id == 1 || d.id == 2 ? (t(), o("div", hs, [e("p", null, [e("img", {
                        src: l(A)("main", "gold")
                    }, null, 8, gs), D(n(l(M)(d.balance, " ", 0)), 1)]), e("p", null, [b(r, {
                        name: "love"
                    }), D(n(l(M)(d.integral, " ", 0)), 1)])])) : (t(), o("div", $s, [e("p", fs, [b(r, {
                        name: `weal${d.id}`
                    }, null, 8, ["name"]), D(n(d.rate) + "% ", 1)])]))], 2))), 128))]))]),
                    _: 1
                })])
            }
        }
    });
const ws = K(ys, [
        ["__scopeId", "data-v-9bb5e81c"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Vip/Weal.vue"]
    ]),
    ks = {
        class: "vip-content-myWelfare"
    },
    Ts = {
        class: "vip-content-myWelfare-head ar-1px-b"
    },
    ms = {
        class: "vip-content-myWelfare-con"
    },
    Vs = {
        class: "card"
    },
    bs = {
        class: "card-head"
    },
    Cs = ["src"],
    Ss = {
        class: "card-head-mon"
    },
    Is = ["src"],
    Rs = ["src"],
    As = {
        class: "card-bottom"
    },
    Ds = {
        key: 0,
        class: "noActive"
    },
    Es = ["onClick"],
    Ms = {
        key: 1,
        class: "card"
    },
    Ns = {
        class: "card-head tilt"
    },
    Ps = ["src"],
    Hs = {
        class: "card-head-mon"
    },
    Us = ["src"],
    Fs = {
        class: "card-bottom"
    },
    Ws = {
        key: 0
    },
    Bs = {
        key: 1
    },
    js = J({
        __name: "MyWelfare",
        emits: ["succeedDialog"],
        setup(S, {
            expose: E,
            emit: c
        }) {
            const k = Z(),
                {
                    setLoading: m
                } = L(),
                h = g(0),
                C = g([]);
            async function f(i) {
                m(!0);
                const r = await W(be({
                    vipLevel: i
                }));
                r && (C.value = r.data.filter(d => d.rewardType > 2 && d.rate > 0 || d.rewardType <= 2)), m(!1)
            }
            async function _(i) {
                const r = await W(Ce({
                    receiveId: i.id,
                    vipLevel: h.value,
                    rewardType: i.rewardType
                }));
                r && (f(h.value), r != null && r.data && c("succeedDialog", {
                    integral: r == null ? void 0 : r.data.integral,
                    balance: r == null ? void 0 : r.data.balance
                }))
            }
            return E({
                getListVipUserRewards: f,
                levelMy: h
            }), (i, r) => {
                const d = F("svg-icon");
                return t(), o("div", ks, [b(ie, {
                    mode: "out-in"
                }, {
                    default: O(() => [(t(), o("div", {
                        class: "slideMy",
                        key: h.value
                    }, [e("div", Ts, [b(d, {
                        name: "crown"
                    }), e("h1", null, n(i.$t("vipDesc1")), 1)]), e("div", ms, [(t(!0), o(R, null, X(C.value, (v, y) => (t(), o("div", {
                        class: "cards",
                        key: y
                    }, [v.rewardType == 1 || v.rewardType == 2 ? (t(), o(R, {
                        key: 0
                    }, [e("div", Vs, [e("div", bs, [e("img", {
                        src: l(A)("main/myWelfare", `welfare${v.rewardType}`)
                    }, null, 8, Cs), e("div", Ss, [e("p", null, [e("img", {
                        src: l(A)("main", "gold")
                    }, null, 8, Is), D(n(l(M)(v.balance, " ", 0)), 1)]), e("p", null, [e("img", {
                        src: l(A)("main", "love2")
                    }, null, 8, Rs), D(n(l(M)(v.integral, " ", 0)), 1)])])]), e("div", As, [e("h1", null, n(i.$t(`wealName${v.rewardType}`)), 1), e("span", null, n(i.$t(`wealDescription${v.rewardType}`)), 1)])]), v.status == 2 ? (t(), o("button", Ds, n(i.$t("vipDesc4")), 1)) : (t(), o("button", {
                        key: 1,
                        class: "active",
                        onClick: a => _(v)
                    }, n(i.$t("vipDesc7")), 9, Es))], 64)) : (t(), o("div", Ms, [e("div", Ns, [e("img", {
                        src: l(A)("main/myWelfare", `welfare${v.rewardType}`)
                    }, null, 8, Ps), e("div", Hs, [e("p", null, [e("img", {
                        src: l(A)("main", "wallet1")
                    }, null, 8, Us), D(n(v.rate) + "%", 1)])])]), e("div", Fs, [v.rewardType != 3 ? (t(), o("h1", Ws, n(i.$t(`wealName${v.rewardType}`)), 1)) : (t(), o("h1", Bs, n(i.$t(`wealName${v.rewardType}_1`)), 1)), e("span", null, n(i.$t(`wealDescription${v.rewardType}`)), 1), v.rewardType == 5 ? (t(), o("div", {
                        key: 2,
                        class: "viewD",
                        onClick: r[0] || (r[0] = a => l(k).push({
                            name: "RebateDetails"
                        }))
                    }, n(i.$t("viewDetail")), 1)) : $("v-if", !0)])]))]))), 128))])]))]),
                    _: 1
                })])
            }
        }
    });
const zs = K(js, [
        ["__scopeId", "data-v-4e842459"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Vip/MyWelfare.vue"]
    ]),
    Q = S => (fe("data-v-eaa4a307"), S = S(), ye(), S),
    Gs = {
        class: "vip-content-recordVsrule"
    },
    xs = {
        class: "vip-content-recordVsrule-head"
    },
    Os = {
        key: 0,
        class: "vip-content-recordVsrule-con"
    },
    Xs = {
        class: "item-left"
    },
    Js = {
        class: "green"
    },
    Qs = {
        class: "item-right"
    },
    qs = ["src"],
    Ks = ["src"],
    Ys = {
        class: "item-left"
    },
    Zs = {
        class: "red"
    },
    Ls = {
        class: "item-right"
    },
    en = Q(() => e("span", null, null, -1)),
    sn = Q(() => e("span", null, null, -1)),
    nn = {
        key: 2,
        class: "item-left"
    },
    an = {
        class: "yellow"
    },
    ln = {
        class: "item-left"
    },
    tn = {
        class: "blue"
    },
    on = {
        class: "item-right"
    },
    rn = Q(() => e("span", null, null, -1)),
    cn = Q(() => e("span", null, null, -1)),
    dn = {
        class: "green"
    },
    vn = {
        key: 4,
        class: "item-left"
    },
    pn = {
        class: "yellow"
    },
    un = {
        key: 1,
        class: "vip-content-recordVsrule-con"
    },
    _n = {
        class: "con-content"
    },
    hn = {
        class: "con-content__title"
    },
    gn = {
        class: "con-content__rules"
    },
    $n = {
        class: "con-content__rules-item__title"
    },
    fn = Q(() => e("div", {
        class: "con-content__rules-item__titleRight"
    }, null, -1)),
    yn = J({
        __name: "RecordVsrule",
        setup(S, {
            expose: E
        }) {
            const {
                t: c
            } = ge(), k = Z();
            let m = re("permission", null);
            m && (m = JSON.parse(m.value));
            const h = g(1);
            m && m[18] === !1 && (h.value = 2);
            const C = [{
                title: c("promotionCriteria"),
                content: c("rVsTip1", [sessionStorage.getItem("vipAmount") || 1e3])
            }, {
                title: c("promotionOrder"),
                content: c("rVsTip2")
            }, {
                title: c("relegationRequirements"),
                content: c("rVsTip3")
            }, {
                title: c("downgradeStandard"),
                content: c("rVsTip4")
            }, {
                title: c("upgradeReward"),
                content: c("rVsTip5")
            }, {
                title: c("wealName2"),
                content: c("rVsTip6")
            }, {
                title: c("wealName3"),
                content: c("rVsTip7")
            }, {
                title: c("wealName4"),
                content: c("rVsTip8")
            }];

            function f(y, a) {
                switch (y) {
                    case 1:
                        return c("vipTip12");
                    case 2:
                        return c("vipTip13");
                    case 3:
                        return c("vipTip10");
                    case 4:
                        return c("vipTip11", [a]);
                    case 5:
                        return c("vipTip6", [a]);
                    case 6:
                        return c("vipTip7");
                    case 7:
                        return c("vipTip15", [a]);
                    case 8:
                        return c("vipTip17", [a])
                }
            }

            function _(y) {
                h.value = y
            }

            function i() {
                k.push({
                    name: "RecordVsruleHistory"
                })
            }
            const r = $e({
                    pageSize: 10,
                    pageNo: 1
                }),
                d = g([]);
            async function v() {
                const y = await W(Se(r));
                y && (d.value = y.data.list)
            }
            return ce(() => {
                v()
            }), E({
                getPageListVipUserRecord: v
            }), (y, a) => {
                const w = F("svg-icon"),
                    u = de("haspermission");
                return t(), o("div", Gs, [e("div", xs, [U((t(), o("button", {
                    class: T({
                        active: h.value == 1
                    }),
                    onClick: a[0] || (a[0] = s => _(1))
                }, [D(n(y.$t("record")), 1)], 2)), [
                    [u, 18]
                ]), e("button", {
                    class: T({
                        active: h.value == 2
                    }),
                    onClick: a[1] || (a[1] = s => _(2))
                }, n(y.$t("rule")), 3)]), h.value == 1 ? U((t(), o("div", Os, [d.value.length > 0 ? (t(!0), o(R, {
                    key: 0
                }, X(d.value, (s, N) => (t(), o("div", {
                    class: "item ar-1px-b",
                    key: N
                }, [s.type == 1 || s.type == 2 ? (t(), o(R, {
                    key: 0
                }, [e("div", Xs, [e("span", Js, n(l(G)(l(x).VipType, s.type)), 1), e("span", null, n(f(s.type, s.remark)), 1), e("span", null, n(s.createTime), 1)]), e("div", Qs, [e("p", null, [e("img", {
                    src: l(A)("main", "gold")
                }, null, 8, qs), D(n(l(M)(s.awardAmount, " ", 0)), 1)]), e("p", null, [e("img", {
                    src: l(A)("main", "love")
                }, null, 8, Ks), D(n(l(M)(s.bonusPoints, " ", 0)), 1)])])], 64)) : $("v-if", !0), s.type == 3 || s.type == 4 ? (t(), o(R, {
                    key: 1
                }, [e("div", Ys, [e("span", Zs, n(l(G)(l(x).VipType, s.type)), 1), e("span", null, n(f(s.type, s.remark)), 1), e("span", null, n(s.createTime), 1)]), e("div", Ls, [en, sn, e("span", null, n(s.experience) + " EXP", 1)])], 64)) : $("v-if", !0), s.type == 5 ? (t(), o("div", nn, [e("span", an, n(l(G)(l(x).VipType, s.type)), 1), e("span", null, n(f(s.type, s.remark)), 1), e("span", null, n(s.createTime), 1)])) : $("v-if", !0), s.type == 6 ? (t(), o(R, {
                    key: 3
                }, [e("div", ln, [e("span", tn, n(l(G)(l(x).VipType, s.type)), 1), e("span", null, n(f(s.type, s.remark)), 1), e("span", null, n(s.createTime), 1)]), e("div", on, [rn, cn, e("span", dn, n(s.experience) + " EXP", 1)])], 64)) : $("v-if", !0), [7, 8].includes(s.type) ? (t(), o("div", vn, [e("span", pn, n(l(G)(l(x).VipType, s.type)), 1), e("span", null, n(f(s.type, s.remark)), 1), e("span", null, n(s.createTime), 1)])) : $("v-if", !0)]))), 128)) : (t(), Y(Ae, {
                    key: 1
                })), U((t(), o("button", {
                    onClick: i
                }, [D(n(y.$t("viewAll")), 1)])), [
                    [u, 18]
                ])])), [
                    [u, 18]
                ]) : (t(), o("div", un, [e("div", _n, [e("div", hn, [e("h1", null, n(y.$t("vipPrivilege")), 1), e("p", null, n(y.$t("vipRule")), 1)]), e("div", gn, [(t(), o(R, null, X(C, (s, N) => e("div", {
                    class: "con-content__rules-item ruleHead",
                    key: N
                }, [b(w, {
                    name: "ruleHead"
                }), e("div", $n, n(s.title), 1), fn, e("p", null, n(s.content), 1)])), 64))])])]))])
            }
        }
    });
const wn = K(yn, [
        ["__scopeId", "data-v-eaa4a307"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Vip/RecordVsrule.vue"]
    ]),
    kn = {
        class: "vip"
    },
    Tn = {
        class: "vip-header"
    },
    mn = {
        class: "vip-header-wrapper"
    },
    Vn = ["src"],
    bn = {
        class: "vip-header-wrapper-name"
    },
    Cn = {
        class: "vip-header-wrapper-name-nickName"
    },
    Sn = {
        class: "vip-content"
    },
    In = {
        class: "vip-content-empirical"
    },
    Rn = {
        class: "red"
    },
    An = ["innerHTML"],
    Dn = {
        class: "vip-content-tip"
    },
    En = {
        class: "succeed"
    },
    Mn = {
        class: "van-dialog__content-title"
    },
    Nn = {
        class: "van-dialog__content-note"
    },
    Pn = {
        class: "main"
    },
    Hn = ["src"],
    Un = {
        class: "yellow"
    },
    Fn = ["src"],
    Wn = ["innerHTML"],
    Bn = {
        class: "van-dialog__content-btn"
    },
    On = J({
        __name: "index",
        setup(S) {
            const c = Ie().getUserInfo,
                k = g(I("main/Avatar", c.userPhoto)),
                m = Z(),
                {
                    setLoading: h
                } = L(),
                C = g(!1),
                f = g(),
                _ = g(),
                i = g(),
                r = g(),
                d = g(),
                v = g(!1);

            function y() {
                m.push({
                    name: "Avatar"
                })
            }
            let a = re("permission", null);
            a && (a = JSON.parse(a.value));
            const w = g(!0);
            a && a[18] === !1 && (w.value = !1);
            const u = g();
            async function s() {
                var V, P, q, B, j, z;
                h(!0);
                const p = await W(Re());
                p && p != null && p.data && (u.value = p.data, i.value.level = (V = u.value) == null ? void 0 : V.vipLevel, i.value.getListVipLevel((P = u.value) == null ? void 0 : P.vipLevel), ((q = u.value) == null ? void 0 : q.vipLevel) > 0 && (r.value.levelMy = (B = u.value) == null ? void 0 : B.vipLevel, r.value.getListVipUserRewards((j = u.value) == null ? void 0 : j.vipLevel)), _.value.level = (z = u.value) == null ? void 0 : z.vipLevel, await _.value.getVipUserLevelDetail(), v.value = !0), h(!1)
            }
            ce(() => {
                s()
            });

            function N(p) {
                ke(() => {
                    var V;
                    i.value.level = p, i.value.getListVipLevel(p), p <= ((V = u.value) == null ? void 0 : V.vipLevel) && (r.value.levelMy = p, r.value.getListVipUserRewards(p))
                })
            }

            function ve(p) {
                f.value = p, C.value = !0
            }

            function pe() {
                C.value = !1, d.value.getPageListVipUserRecord()
            }
            const ue = (p, V) => {
                p = I("images", "avatar1");
                let P = document.querySelector(`.${V}`);
                P.src = p
            };
            return (p, V) => {
                var j, z, ee, se, ne;
                const P = F("NavBar"),
                    q = F("van-dialog"),
                    B = de("lazy");
                return t(), o("div", kn, [e("div", Tn, [b(P, {
                    title: "VIP",
                    class: "main",
                    "left-arrow": "",
                    onClickLeft: V[0] || (V[0] = H => l(m).go(-1))
                }), e("div", mn, [e("div", {
                    class: "vip-header-wrapper-avatar",
                    onClick: y
                }, [$(` <img v-lazy="avatarUrl" :data-img="getIconsPublic('images', 'avatar1')" /> `), e("img", {
                    src: k.value,
                    class: "userAvatar",
                    onError: V[1] || (V[1] = H => ue(k.value, "userAvatar"))
                }, null, 40, Vn)]), e("div", bn, [e("div", {
                    class: T(["vip-header-wrapper-name-vip", ["n" + ((j = u.value) == null ? void 0 : j.vipLevel)]])
                }, null, 2), e("div", Cn, [e("h3", null, n((z = u.value) == null ? void 0 : z.nickName), 1)])])])]), e("div", Sn, [e("div", In, [e("div", null, [e("p", Rn, n(p.$t("eightThousandEXP", [w.value ? (ee = u.value) == null ? void 0 : ee.exp : 0])), 1), e("p", null, n(p.$t("myExperience")), 1)]), e("div", null, [e("p", {
                    class: "timeTop",
                    innerHTML: p.$t("fifteenDays", [w.value ? (se = u.value) == null ? void 0 : se.settlementDate : 0])
                }, null, 8, An), e("p", null, n(p.$t("settlementTime")), 1)])]), e("div", Dn, n(p.$t("vipTip18")), 1), $("vip卡片"), b(cs, {
                    ref_key: "vipCardRef",
                    ref: _,
                    haspermission: w.value,
                    onChangeLevel: N
                }, null, 8, ["haspermission"]), $("等级福利"), b(ws, {
                    ref_key: "weal",
                    ref: i
                }, null, 512), $("我的福利"), U(b(zs, {
                    onSucceedDialog: ve,
                    ref_key: "myWelfare",
                    ref: r
                }, null, 512), [
                    [we, ((ne = u.value) == null ? void 0 : ne.vipLevel) > 0]
                ]), $("记录规则"), v.value ? (t(), Y(wn, {
                    key: 0,
                    ref_key: "recordVsrule",
                    ref: d
                }, null, 512)) : $("v-if", !0)]), $("领取成功弹窗"), b(q, {
                    show: C.value,
                    "onUpdate:show": V[3] || (V[3] = H => C.value = H),
                    "show-confirm-button": !1,
                    "z-index": "99"
                }, {
                    default: O(() => {
                        var H, ae, le, te;
                        return [U(e("img", En, null, 512), [
                            [B, l(A)("public", "succeed")]
                        ]), e("div", Mn, n(p.$t("receivedSuccessfully")), 1), e("div", Nn, [e("div", null, [e("p", Pn, [e("img", {
                            src: l(A)("main", "love")
                        }, null, 8, Hn), D(n(l(M)((H = f.value) == null ? void 0 : H.integral, " ", 0)), 1)]), e("p", Un, [e("img", {
                            src: l(A)("main", "gold")
                        }, null, 8, Fn), D(n(l(M)((ae = f.value) == null ? void 0 : ae.balance, " ", 0)), 1)])]), e("div", null, [e("p", {
                            innerHTML: p.$t("vipTip4", [(le = f.value) == null ? void 0 : le.integral, (te = f.value) == null ? void 0 : te.balance])
                        }, null, 8, Wn), $(" <p>{{ $t('vipTip5') }}</p> ")])]), e("div", Bn, [e("button", {
                            onClick: pe
                        }, n(p.$t("sure")), 1)]), U(e("img", {
                            class: "close",
                            onClick: V[2] || (V[2] = jn => C.value = !1)
                        }, null, 512), [
                            [B, l(I)("main", "close")]
                        ])]
                    }),
                    _: 1
                }, 8, ["show"])])
            }
        }
    });
export {
    On as _
};