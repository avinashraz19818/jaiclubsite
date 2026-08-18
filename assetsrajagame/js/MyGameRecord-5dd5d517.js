import {
    H as N,
    T as P,
    r as n,
    X as A,
    I as u,
    J as d,
    K as t,
    aA as B,
    Q as _,
    R as i,
    an as y,
    at as b,
    ao as v,
    O as s
} from "./common.modules-6e40a8be.js";
import {
    E as w
} from "./page-activity-Bonus-fb1756d3.js";
import {
    M as z
} from "./MayrecordList-dcc660bf.js";
import {
    A as D,
    eO as x,
    _ as E
} from "./page-activity-ActivityDetail-dd640e64.js";
const H = {
        class: "MyGameRecord__C"
    },
    S = {
        key: 0,
        class: "MyGameRecord__C-head"
    },
    V = {
        class: "MyGameRecord__C-body"
    },
    q = {
        key: 1,
        class: "MyGameRecord__C-body-empty"
    },
    F = {
        key: 1,
        class: "MyGameRecord__C-foot"
    },
    I = {
        class: "MyGameRecord__C-foot-page"
    },
    L = N({
        __name: "MyGameRecord",
        props: {
            typeid: {
                type: Number,
                required: !0
            },
            goPathName: {
                type: String,
                required: !0
            },
            hasHead: {
                type: Boolean,
                required: !0,
                default: !0
            }
        },
        setup(g, {
            expose: f
        }) {
            const m = g,
                C = P(),
                l = n(4),
                R = n(20),
                a = n(1),
                c = n([]),
                M = o => {
                    C.push({
                        name: o
                    })
                },
                h = () => {
                    a.value--, r()
                },
                G = () => {
                    a.value++, r()
                },
                r = async (o = !1) => {
                    if (m.typeid == null) return;
                    o && (a.value = 1);
                    const e = await D(x({
                        pageSize: R.value,
                        pageNo: a.value,
                        typeId: m.typeid
                    }));
                    c.value = (e == null ? void 0 : e.data.list) || [], l.value = (e == null ? void 0 : e.data.totalPage) || 0
                };
            return f({
                getData: r
            }), A(() => {
                r()
            }), (o, e) => {
                const k = u("svg-icon"),
                    p = u("van-icon");
                return s(), d("div", H, [o.hasHead ? (s(), d("div", S, [t("div", {
                    class: "MyGameRecord__C-head-moreB",
                    onClick: e[0] || (e[0] = j => M(o.goPathName))
                }, [B(_(o.$t("more")) + " ", 1), i(k, {
                    name: "rightCircle"
                })])])) : y("v-if", !0), t("div", V, [c.value.length ? (s(), b(z, {
                    key: 0,
                    mayrecord: c.value
                }, null, 8, ["mayrecord"])) : (s(), d("div", q, [i(w)]))]), c.value.length ? (s(), d("div", F, [t("div", {
                    class: v(["MyGameRecord__C-foot-previous", {
                        disabled: a.value <= 1
                    }]),
                    onClick: h
                }, [i(p, {
                    name: "arrow-left",
                    class: "MyGameRecord__C-icon",
                    size: "20"
                })], 2), t("div", I, _(a.value) + "/" + _(l.value), 1), t("div", {
                    class: v(["MyGameRecord__C-foot-next", {
                        disabled: a.value >= l.value
                    }]),
                    onClick: G
                }, [i(p, {
                    name: "arrow",
                    class: "MyGameRecord__C-icon",
                    size: "20"
                })], 2)])) : y("v-if", !0)])
            }
        }
    });
const K = E(L, [
    ["__scopeId", "data-v-36ddca8e"],
    ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Home/AllLotteryGames/FD/MyGameRecord.vue"]
]);
export {
    K as F
};