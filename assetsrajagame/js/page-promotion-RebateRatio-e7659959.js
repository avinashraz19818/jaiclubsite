import {
    H as z,
    A as D,
    r as i,
    T as G,
    B as V,
    D as j,
    I as v,
    J as l,
    R as c,
    P as T,
    au as h,
    K as a,
    M as C,
    N as k,
    O as r,
    ao as E,
    Q as d,
    aA as F
} from "./common.modules-6e40a8be.js";
import {
    N as K
} from "./page-home-AllGames-79e58d22.js";
import {
    A as M,
    aK as O,
    cI as P,
    _ as S
} from "./page-activity-ActivityDetail-dd640e64.js";
import "./page-turntable-assets-d6267459.js";
import "./native/index-c99be19a.js";
import "./en-cbb8c2f8.js";
const H = {
        class: "x-page"
    },
    J = {
        class: "x-page-list"
    },
    Q = {
        class: "title"
    },
    U = {
        class: "box"
    },
    q = {
        class: "sum"
    },
    W = {
        class: "num"
    },
    X = z({
        __name: "index",
        setup(Y) {
            const {
                t: s
            } = D(), L = i(null), m = i(0), _ = i(0), w = e => {
                _.value = e.item.codeType, window.scroll({
                    top: 0
                })
            }, x = e => parseFloat(e), N = G(), R = [{
                name: s("lottery"),
                img: "lottery",
                id: 1,
                codeType: 0
            }, {
                name: s("live"),
                img: "video",
                id: 6,
                codeType: 2
            }, {
                name: s("sport"),
                img: "sport",
                id: 5,
                codeType: 3
            }, {
                name: s("chess"),
                img: "chess",
                id: 7,
                codeType: 4
            }, {
                name: s("electric"),
                img: "slot",
                id: 4,
                codeType: 1
            }], n = i([{
                type: "rebateratelist",
                title: s("commissionTitle1"),
                content: []
            }, {
                type: "dianzilist",
                title: s("commissionTitle2"),
                content: []
            }, {
                type: "shixunlist",
                title: s("commissionTitle3"),
                content: []
            }, {
                type: "tiyulist",
                title: s("commissionTitle4"),
                content: []
            }, {
                type: "chesslist",
                title: s("commissionTitle5"),
                content: []
            }]), y = V([]);
            let g = i([]);
            const A = async () => {
                    const e = await M(O());
                    e && (e.data.forEach(t => {
                        t.state === 1 && y.push({
                            id: t.id,
                            isShow: t.state === 1,
                            title: s("code" + t.typeNameCode),
                            img: t.categoryImg,
                            key: t.categoryCode.toLocaleLowerCase()
                        })
                    }), g.value = R.filter(t => y.some(u => t.id === u.id)))
                },
                I = async () => {
                    try {
                        const e = await P();
                        n.value[0].content = e.rebateratelist, n.value[1].content = e.dianzilist, n.value[2].content = e.shixunlist, n.value[3].content = e.tiyulist, n.value[4].content = e.chesslist
                    } catch (e) {
                        console.log(e)
                    }
                };
            return j(() => {
                I(), A()
            }), (e, t) => {
                const u = v("NavBar"),
                    f = v("svg-icon"),
                    B = v("van-sticky");
                return r(), l("div", H, [c(u, {
                    title: e.$t("rebateRatio"),
                    "left-arrow": "",
                    onClickLeft: t[0] || (t[0] = o => T(N).go(-1))
                }, null, 8, ["title"]), c(B, {
                    "offset-top": 46,
                    container: L.value,
                    class: "bet-container-sticky"
                }, {
                    default: h(() => [a("div", null, [c(K, {
                        list: T(g),
                        active: m.value,
                        "onUpdate:active": t[1] || (t[1] = o => m.value = o),
                        tabClassName: "tabs",
                        onOnClickTab: w,
                        activeClassName: "tab_active",
                        ref: "tabRefs",
                        tabItemClassName: "funtab_item"
                    }, {
                        default: h(({
                            item: o,
                            index: p
                        }) => [a("div", {
                            class: E(["tab_item", {
                                tab_active: p === m.value
                            }])
                        }, [c(f, {
                            name: o.img
                        }, null, 8, ["name"]), a("span", null, d(o.name), 1)], 2)]),
                        _: 1
                    }, 8, ["list", "active"])])]),
                    _: 1
                }, 8, ["container"]), a("div", J, [(r(!0), l(C, null, k(n.value[_.value].content, (o, p) => (r(), l("div", {
                    class: "item",
                    key: p
                }, [a("div", Q, [F(d(e.$t("rebateLevel")) + " ", 1), a("span", null, "L" + d(o.rebate_Lv), 1)]), a("div", U, [(r(!0), l(C, null, k(o.rebateLevels, (b, $) => (r(), l("div", {
                    class: "li",
                    key: $
                }, [c(f, {
                    name: "round",
                    class: "img"
                }), a("div", null, [a("span", q, d(e.$t("lowerRrebate", [b.levelId])), 1), a("span", W, d(x(b.amount)) + "%", 1)])]))), 128))])]))), 128))])])
            }
        }
    });
const ne = S(X, [
    ["__scopeId", "data-v-a6a0c110"],
    ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/promotion/RebateRatio/index.vue"]
]);
export {
    ne as
    default
};