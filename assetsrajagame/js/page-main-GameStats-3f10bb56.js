import {
    H as L,
    A as $,
    T as G,
    r as I,
    B as D,
    D as H,
    I as g,
    az as P,
    J as c,
    R as _,
    P as i,
    K as t,
    au as E,
    Q as o,
    at as R,
    M as N,
    N as k,
    x as T,
    v as V,
    O as r,
    aw as w
} from "./common.modules-6e40a8be.js";
import {
    N as W,
    bV as y,
    bW as j,
    bX as z,
    c as h,
    g as B,
    _ as F
} from "./page-activity-ActivityDetail-dd640e64.js";
import {
    E as J
} from "./page-activity-Bonus-fb1756d3.js";
import "./page-turntable-assets-d6267459.js";
import "./native/index-c99be19a.js";
import "./en-cbb8c2f8.js";
const s = W.global.t;
s("lottery"), s("electronic"), s("sport"), s("live"), s("chess"), s("fishing"), s("miniGame");
const K = [{
        name: s("chess"),
        type: 5,
        icon: "iconChess",
        typeName: "chesscard"
    }, {
        name: s("fishing"),
        type: 3,
        icon: "iconFishing",
        typeName: "fish"
    }, {
        name: s("electronic"),
        type: 2,
        icon: "iconElectric",
        typeName: "electronic"
    }, {
        name: s("lottery"),
        type: 0,
        icon: "iconLottery",
        typeName: "lottery"
    }, {
        name: s("sport"),
        type: 4,
        icon: "iconPhysics",
        typeName: "sport"
    }, {
        name: s("live"),
        type: 5,
        icon: "iconRealPerson",
        typeName: "video"
    }, {
        name: s("miniGame"),
        type: 6,
        icon: "iconMiniGame",
        typeName: "smallgame"
    }, {
        name: s("electronic"),
        type: 2,
        icon: "iconSlots",
        typeName: "slot"
    }],
    O = {
        class: "gamestats-container"
    },
    Q = {
        class: "gamestats-container-header"
    },
    U = {
        class: "gamestats-container-banner"
    },
    X = {
        class: "gamestats-container-list-wrapper"
    },
    Z = {
        key: 1,
        class: "gamestats-container-items"
    },
    ee = {
        alt: ""
    },
    te = {
        class: "gamestats-container-item-content"
    },
    ae = {
        alt: ""
    },
    se = {
        class: "gamestats-container-item-content-list"
    },
    ne = L({
        __name: "index",
        setup(oe) {
            const {
                t: m
            } = $(), A = G(), v = I(0), M = [{
                title: m("today"),
                records: "hello"
            }, {
                title: m("yesterday"),
                records: "hello"
            }, {
                title: m("thisWeek"),
                records: "hello"
            }, {
                title: m("thisMonth"),
                records: "hello"
            }], p = a => {
                let e = {
                    start: 0,
                    end: 0
                };
                switch (a) {
                    case 0:
                        e = y().today;
                        break;
                    case 1:
                        e = y().yesterday;
                        break;
                    case 2:
                        e = y().last7days;
                        break;
                    case 3:
                        e = y().thisMonth;
                        break
                }
                return {
                    startDate: T(e.start * 1e3).format("YYYY-MM-DD HH:mm:ss"),
                    endDate: T(e.end * 1e3).format("YYYY-MM-DD HH:mm:ss")
                }
            }, u = D({
                startDate: p(0).startDate,
                endDate: p(0).endDate
            }), q = a => {
                const e = K.find(d => a.gameTypeName.toLowerCase() === d.typeName);
                return console.log("ite: ", e), e == null ? void 0 : e.icon
            }, l = D({
                list: [],
                sumBetAmount: 0
            }), b = async () => {
                const [a, e] = await j(z(u));
                a && V({
                    message: a.msg,
                    wordBreak: "break-word"
                }), e && (l.list = e.gameStatis, l.sumBetAmount = e.sumBetAmount)
            };
            H(() => {
                b()
            });
            const C = a => {
                u.startDate = p(a).startDate, u.endDate = p(a).endDate, b()
            };
            return (a, e) => {
                const d = g("NavBar"),
                    S = g("van-tab"),
                    Y = g("van-tabs"),
                    f = P("lazy");
                return r(), c("div", O, [_(d, {
                    title: a.$t("gameStats"),
                    "left-arrow": "",
                    onClickLeft: e[0] || (e[0] = n => i(A).go(-1))
                }, null, 8, ["title"]), t("div", Q, [_(Y, {
                    active: v.value,
                    "onUpdate:active": e[1] || (e[1] = n => v.value = n),
                    type: "card",
                    onChange: C
                }, {
                    default: E(() => [(r(), c(N, null, k(M, n => _(S, {
                        title: n.title
                    }, null, 8, ["title"])), 64))]),
                    _: 1
                }, 8, ["active"])]), t("div", U, [t("h1", null, o(i(h)(l.sumBetAmount || 0)), 1), t("span", null, o(a.$t("totalBetAmount")), 1)]), t("div", X, [l.list.length === 0 ? (r(), R(J, {
                    key: 0,
                    style: {
                        "margin-top": "40px"
                    }
                })) : (r(), c("div", Z, [(r(!0), c(N, null, k(l.list, (n, x) => (r(), c("div", {
                    class: "gamestats-container-item",
                    key: x
                }, [t("h1", null, [w(t("img", ee, null, 512), [
                    [f, i(B)("main", q(n))]
                ]), t("span", null, o(n.gameTypeName), 1)]), t("div", te, [w(t("img", ae, null, 512), [
                    [f, i(B)("main", "gameStatsSteps")]
                ]), t("div", se, [t("div", null, [t("h4", null, o(a.$t("betAmount")), 1), t("h5", null, o(i(h)(n.betAmount)), 1)]), t("div", null, [t("h4", null, o(a.$t("betTimes")), 1), t("h5", null, o(n.betCount), 1)]), t("div", null, [t("h4", null, o(a.$t("winningAmount")), 1), t("span", null, o(i(h)(n.betWinLossAmount)), 1)])])])]))), 128))]))])])
            }
        }
    });
const de = F(ne, [
    ["__scopeId", "data-v-0fabbe57"],
    ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/main/GameStats/index.vue"]
]);
export {
    de as
    default
};