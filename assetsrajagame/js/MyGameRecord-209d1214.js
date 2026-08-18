import {
    H as b,
    T as z,
    r as h,
    X as x,
    I as M,
    J as v,
    K as _,
    aA as E,
    Q as L,
    R as g,
    an as G,
    at as H,
    ao as k,
    O as f
} from "./common.modules-6e40a8be.js";
import {
    E as S
} from "./page-activity-Bonus-fb1756d3.js";
import {
    M as V
} from "./MayrecordList-c7fc460d.js";
import {
    A as q,
    eP as K,
    _ as D
} from "./page-activity-ActivityDetail-dd640e64.js";
const $ = {
        class: "MyGameRecord__C"
    },
    J = {
        key: 0,
        class: "MyGameRecord__C-head"
    },
    Q = {
        class: "MyGameRecord__C-body"
    },
    X = {
        key: 1,
        class: "MyGameRecord__C-body-empty"
    },
    F = {
        key: 1,
        class: "MyGameRecord__C-foot"
    },
    O = {
        class: "MyGameRecord__C-foot-page"
    },
    U = b({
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
        setup(w, {
            expose: A
        }) {
            const R = w,
                N = z(),
                C = h(4),
                I = h(20),
                m = h(1),
                u = h([]),
                P = c => {
                    N.push({
                        name: c
                    })
                },
                j = () => {
                    m.value--, y()
                },
                T = () => {
                    m.value++, y()
                },
                y = async (c = !1) => {
                    if (R.typeid == null) return;
                    c && (m.value = 1);
                    const n = await q(K({
                            pageSize: I.value,
                            pageNo: m.value,
                            typeId: R.typeid
                        })),
                        s = (n == null ? void 0 : n.data.list) || [];
                    for (let o = 0; s.length > o; o++) {
                        let i = s[o].gameType.split(","),
                            e = s[o].selectType.split(",");
                        for (let l = 0; i.length > l; l++)
                            if (i[l] == "1" || i[l] == "2" || i[l] == "3") s[o].gameType = "1", s[o].oneList = e;
                            else if (i[l] == "5" || i[l] == "6") {
                            let p = [],
                                d = [],
                                r = [];
                            for (let t = 0; e.length > t; t++) {
                                if (e[t] == "|11|" || e[t] == "|22|" || e[t] == "|33|" || e[t] == "|44|" || e[t] == "|55|" || e[t] == "|66|") {
                                    let a = e[t].split("|");
                                    a.pop(), a.shift(), p.push(a.join())
                                }
                                if (e[t] == ":11:" || e[t] == ":22:" || e[t] == ":33:" || e[t] == ":44:" || e[t] == ":55:" || e[t] == ":66:") {
                                    let a = e[t].split(":");
                                    a.pop(), a.shift(), d.push(a.join())
                                }
                                if (e[t] == ":1:" || e[t] == ":2:" || e[t] == ":3:" || e[t] == ":4:" || e[t] == ":5:" || e[t] == ":6:") {
                                    let a = e[t].split(":");
                                    a.pop(), a.shift(), r.push(a.join())
                                }
                            }
                            s[o].gameType = "2", s[o].oneList = p, s[o].towList = B(d, r)
                        } else if (i[l] == "7" || i[l] == "8") {
                            let p = [],
                                d = !1;
                            for (let r = 0; e.length > r; r++) {
                                if (e[r] == "|111|" || e[r] == "|222|" || e[r] == "|333|" || e[r] == "|444|" || e[r] == "|555|" || e[r] == "|666|") {
                                    let t = e[r].split("|");
                                    t.pop(), t.shift(), p.push(t.join())
                                }
                                e[r] == "|AAA|" && (d = !0), s[o].oneList = p, s[o].towList = d, s[o].gameType = "3"
                            }
                        } else if (i[l] == "9" || i[l] == "10" || i[l] == "4") {
                            let p = [],
                                d = !1,
                                r = [];
                            for (let t = 0; e.length > t; t++) {
                                if (e[t] == "|1|" || e[t] == "|2|" || e[t] == "|3|" || e[t] == "|4|" || e[t] == "|5|" || e[t] == "|6|") {
                                    let a = e[t].split("|");
                                    a.pop(), a.shift(), p.push(a.join())
                                }
                                if (e[t] == "|ABC|" && (d = !0), e[t] == ".1." || e[t] == ".2." || e[t] == ".3." || e[t] == ".4." || e[t] == ".5." || e[t] == ".6.") {
                                    let a = e[t].split(".");
                                    a.pop(), a.shift(), r.push(a.join())
                                }
                            }
                            s[o].oneList = p, s[o].towList = d, s[o].threeList = r, s[o].gameType = "4"
                        }
                    }
                    u.value = s || [], C.value = (n == null ? void 0 : n.data.totalPage) || 0
                },
                B = (c, n) => {
                    let s = [];
                    for (var o = 0; c.length > o; o++) {
                        let e = c[o],
                            l = [];
                        for (var i = 0; n.length > i; i++) l.push(n[i]);
                        if (l.length > 0) {
                            let p = l.sort().join(",");
                            s.push(e + "|" + p)
                        }
                    }
                    return s.sort()
                };
            return A({
                getData: y
            }), x(() => {
                y()
            }), (c, n) => {
                const s = M("svg-icon"),
                    o = M("van-icon");
                return f(), v("div", $, [c.hasHead ? (f(), v("div", J, [_("div", {
                    class: "MyGameRecord__C-head-moreB",
                    onClick: n[0] || (n[0] = i => P(c.goPathName))
                }, [E(L(c.$t("more")) + " ", 1), g(s, {
                    name: "rightCircle"
                })])])) : G("v-if", !0), _("div", Q, [u.value.length ? (f(), H(V, {
                    key: 0,
                    mayrecord: u.value
                }, null, 8, ["mayrecord"])) : (f(), v("div", X, [g(S)]))]), u.value.length ? (f(), v("div", F, [_("div", {
                    class: k(["MyGameRecord__C-foot-previous", {
                        disabled: m.value <= 1
                    }]),
                    onClick: j
                }, [g(o, {
                    name: "arrow-left",
                    class: "MyGameRecord__C-icon",
                    size: "20"
                })], 2), _("div", O, L(m.value) + "/" + L(C.value), 1), _("div", {
                    class: k(["MyGameRecord__C-foot-next", {
                        disabled: m.value >= C.value
                    }]),
                    onClick: T
                }, [g(o, {
                    name: "arrow",
                    class: "MyGameRecord__C-icon",
                    size: "20"
                })], 2)])) : G("v-if", !0)])
            }
        }
    });
const te = D(U, [
    ["__scopeId", "data-v-cffd8c9f"],
    ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Home/AllLotteryGames/K3/MyGameRecord.vue"]
]);
export {
    te as M
};