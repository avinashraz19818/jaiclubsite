import {
    H,
    A as V,
    r as d,
    T as U,
    C as q,
    a0 as oe,
    D as ie,
    I,
    az as ce,
    J as y,
    R as u,
    au as B,
    K as t,
    an as D,
    Q as a,
    P as f,
    ao as A,
    M as F,
    N as J,
    O as g,
    aw as E,
    at as de
} from "./common.modules-6e40a8be.js";
import {
    m as re,
    n as ue,
    A as m,
    o as ve,
    p as pe,
    c as j,
    g as _e,
    b as ge,
    R as he,
    q as ke,
    s as fe,
    t as ye,
    _ as K,
    v as we,
    w as me
} from "./page-activity-ActivityDetail-dd640e64.js";
import {
    E as be
} from "./page-activity-Bonus-fb1756d3.js";
const Te = {
        class: "dailySignIn__container"
    },
    $e = {
        class: "task-banner"
    },
    Ae = {
        class: "banner-title"
    },
    Ie = {
        class: "banner-content"
    },
    Ce = {
        class: "task-panel"
    },
    De = {
        key: 0,
        class: "task-item"
    },
    Re = {
        class: "task-item-header"
    },
    Ne = {
        class: "hearder-status new"
    },
    Pe = {
        class: "headerR"
    },
    Se = {
        class: "task-item-type"
    },
    Le = {
        class: "type-title new"
    },
    ze = {
        class: "type-tip"
    },
    je = {
        class: "task-item-description"
    },
    Be = {
        class: "task-item-bottom"
    },
    Ge = {
        class: "bottom-title"
    },
    Me = {
        class: "task-item-header"
    },
    Oe = {
        key: 0,
        class: "task-item-subject"
    },
    We = {
        class: "sub-title"
    },
    xe = {
        class: "subject"
    },
    Ee = {
        class: "schedule"
    },
    He = {
        class: "subject"
    },
    Ve = {
        class: "schedule"
    },
    Ue = {
        key: 1,
        class: "task-item-type"
    },
    qe = {
        class: "type-tip"
    },
    Fe = {
        class: "task-item-description"
    },
    Je = {
        class: "task-item-bottom"
    },
    Ke = {
        class: "bottom-title"
    },
    Qe = ["onClick"],
    Xe = {
        class: "dialog-window"
    },
    Ye = {
        class: "dialog-wrapper"
    },
    Ze = {
        class: "dialog-title"
    },
    et = {
        class: "dialog-tips"
    },
    tt = {
        class: "dialog-content"
    },
    at = H({
        __name: "index",
        setup(Q) {
            const {
                t: o
            } = V(), w = d(!1), h = U(), {
                ActiveTaskMap: c,
                ActiveSotre: C,
                getActive: b
            } = re();
            b();
            const {
                downAppTip: T
            } = ue(), k = d(""), R = d("0"), i = d([]), S = d([]), N = d([]), l = q(() => {
                let e = [...S.value, ...N.value];
                if (e.length == 0) return [];
                const s = ["", 2, 1, 3];
                e = e.sort((_, $) => s[_.status] - s[$.status]);
                const v = e.filter(_ => _.status == 1);
                v.sort((_, $) => z($.schedule, $.taskTarget) - z(_.schedule, _.taskTarget));
                const W = e.findIndex(_ => _.status == 1);
                return e.splice(W, v.length, ...v), e
            }), p = async () => {
                const e = await m(fe());
                e && (S.value = e.data.map(s => ({ ...s,
                    type: "week"
                })) || [])
            }, P = async () => {
                const e = await m(ye());
                e && (N.value = e.data.map(s => ({ ...s,
                    type: "day"
                })) || [])
            }, L = async () => {
                p(), P()
            }, G = () => {
                h.push({
                    name: "activity"
                })
            };

            function z(e, s) {
                return s == 0 ? 0 : e / s * 100
            }
            const r = async () => {
                    i.value.length = 0;
                    const e = await m(ve());
                    e != null && e.data && i.value.push(e == null ? void 0 : e.data)
                },
                X = e => ({
                    1: o("goComplete"),
                    2: o("receive"),
                    3: o("claimed")
                })[e] || "",
                Y = e => ({
                    1: o("undone"),
                    2: o("complete"),
                    3: o("complete")
                })[e] || "",
                Z = e => ({
                    0: o("goComplete"),
                    1: o("receive"),
                    2: o("claimed"),
                    3: o("claimed")
                })[e] || "",
                ee = e => ({
                    0: o("undone"),
                    1: o("actTip2"),
                    2: o("claimed"),
                    3: o("complete")
                })[e] || "",
                M = d(null),
                te = async e => {
                    M.value && clearTimeout(M.value), M.value = setTimeout(async () => {
                        if (e.status == 1) return se(e);
                        if (e.status == 3) return;
                        let s;
                        e.type == "week" ? s = await m(he({
                            weeklyAwardId: e.configId
                        })) : e.type == "day" && (s = await m(ke({
                            dailyAwardId: e.configId
                        }))), s.code === 0 && (w.value = !0, R.value = e.taskAwardAmount, k.value = e.taskTitle, L())
                    }, 100)
                },
                O = d(null),
                ae = async e => {
                    O.value && clearTimeout(O.value), O.value = setTimeout(async () => {
                        if ([2, 3].includes(e.status)) return;
                        if (e.status == 0) return await T("Recharge");
                        await m(pe({
                            id: e.id
                        })) && (w.value = !0, R.value = e.totalNumber == 0 ? "0" : (Math.floor(e.amount / e.totalNumber * 100) / 100).toString(), k.value = e.title, r())
                    }, 100)
                },
                se = async e => {
                    if (e.taskId == "D20") return e.schedule < e.taskTarget ? await T("Recharge") : h.push({
                        name: "home"
                    });
                    if (!c[e.taskId].goPath) return;
                    if (c[e.taskId].homeType && sessionStorage.setItem("clickedGameType", c[e.taskId].homeType), c[e.taskId].goPath == "Recharge" || c[e.taskId].goPath == "Withdraw") return T(c[e.taskId].goPath);
                    h.push({
                        name: c[e.taskId].goPath
                    })
                },
                ne = () => {
                    h.push({
                        name: "DailyTasks-Record"
                    })
                };
            return oe(() => C.value.isOpenActivityAward, e => {
                e && L()
            }, {
                immediate: !0
            }), ie(() => {
                r()
            }), (e, s) => {
                var x;
                const v = I("svg-icon"),
                    W = I("NavBar"),
                    _ = I("van-dialog"),
                    $ = ce("lazy");
                return g(), y("div", Te, [u(W, {
                    title: "",
                    placeholder: !1,
                    "left-arrow": "",
                    onClickLeft: G
                }, {
                    right: B(() => [t("div", {
                        class: "navi-record",
                        onClick: ne
                    }, [u(v, {
                        name: "watchCollection"
                    }), t("span", null, a(e.$t("awardsRecord")), 1)])]),
                    _: 1
                }), t("div", $e, [t("div", null, [D(`				<img v-lazy="getIconsPublic('activity/DailyTask', 'present')" />`), t("p", null, [t("div", Ae, a(e.$t("actTip1")), 1), t("div", Ie, [t("div", null, a(e.$t("awardsTip1")), 1), t("div", null, a(e.$t("awardsTip3")), 1)])])])]), t("div", Ce, [i.value.length > 0 ? (g(), y("div", De, [t("div", Re, [t("div", Ne, a(e.$t("actTip3")), 1), t("span", Pe, a(ee((x = i.value[0]) == null ? void 0 : x.status)), 1)]), t("div", Se, [t("div", Le, [u(v, {
                    name: "actNewGift"
                }), t("div", null, a(i.value[0].title), 1)]), t("div", ze, a(i.value[0].receivedNumber + "/" + i.value[0].totalNumber), 1)]), t("div", je, a(i.value[0].description), 1), t("div", Be, [t("div", null, a(e.$t("awardsAmount")), 1), t("div", Ge, [D(` <img v-lazy="getIcons('wallet', 'balance')" /> `), u(v, {
                    name: "activityWallet"
                }), t("span", null, a(f(j)(i.value[0].amount)), 1)])]), t("div", {
                    class: A(["btn btnNew", `status${i.value[0].status}`]),
                    onClick: s[0] || (s[0] = n => ae(i.value[0]))
                }, a(Z(i.value[0].status)), 3)])) : D("v-if", !0), (g(!0), y(F, null, J(l.value, (n, le) => (g(), y("div", {
                    class: "task-item",
                    key: le
                }, [t("div", Me, [t("div", {
                    class: A(["hearder-status", `${n.type}`])
                }, a(n.type == "week" ? e.$t("actTip4") : e.$t("dailyMission")), 3), t("span", {
                    class: A(n.status == 2 ? "headerR" : "headerGray")
                }, a(Y(n.status)), 3)]), n.taskId == "D20" ? (g(), y("div", Oe, [t("div", We, [u(v, {
                    name: f(c).A1.icon
                }, null, 8, ["name"]), t("div", null, a(n.taskTitle), 1)]), t("div", xe, [t("span", null, a(e.$t("recharge")), 1), t("span", Ee, a(n.schedule + "/" + n.taskTarget), 1)]), t("div", He, [t("span", null, a(e.$t("betting")), 1), t("span", Ve, a(n.scheduleTwo + "/" + n.targetTwo), 1)])])) : (g(), y("div", Ue, [t("div", {
                    class: A(["type-title", [f(c)[n.taskId].icon]])
                }, [u(v, {
                    name: f(c)[n.taskId].icon
                }, null, 8, ["name"]), t("div", null, a(n.taskTitle), 1)], 2), t("div", qe, a(n.schedule + "/" + n.taskTarget), 1)])), t("div", Fe, a(n.taskDescribe), 1), t("div", Je, [t("div", null, a(e.$t("awardsAmount")), 1), t("div", Ke, [u(v, {
                    name: "activityWallet"
                }), D(` <img v-lazy="getIcons('wallet', 'balance')" /> `), t("span", null, a(f(j)(n.taskAwardAmount)), 1)])]), t("div", {
                    class: A(["btn btnOther", `status${n.status}`]),
                    onClick: rt => te(n)
                }, a(X(n.status)), 11, Qe)]))), 128))]), u(_, {
                    show: w.value,
                    "onUpdate:show": s[3] || (s[3] = n => w.value = n),
                    "show-confirm-button": !1,
                    className: "noOverHidden"
                }, {
                    default: B(() => [t("div", Xe, [t("div", Ye, [E(t("img", null, null, 512), [
                        [$, f(_e)("public", "succeed")]
                    ]), t("div", Ze, a(e.$t("awardsReceived")), 1), t("div", et, a(k.value), 1), t("div", tt, [u(v, {
                        name: "receivedSuccessfuly"
                    }), D(` <img v-lazy="getIcons('wallet', 'balance')" /> `), t("span", null, a(f(j)(R.value)), 1)]), t("div", {
                        class: "dialog-btn",
                        onClick: s[1] || (s[1] = n => w.value = !1)
                    }, a(e.$t("confirm")), 1), t("div", {
                        class: "dialog-footer",
                        onClick: s[2] || (s[2] = n => w.value = !1)
                    }, [E(t("img", null, null, 512), [
                        [$, f(ge)("activity/DailyTask", "close")]
                    ])])])])]),
                    _: 1
                }, 8, ["show"])])
            }
        }
    });
const st = K(at, [
        ["__scopeId", "data-v-d7213382"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/activity/DailyTasks/index.vue"]
    ]),
    _t = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: st
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    nt = {
        class: "task-record-container"
    },
    lt = {
        class: "head"
    },
    ot = {
        class: "record-panel van-clearfix"
    },
    it = {
        class: "markRed"
    },
    ct = H({
        __name: "index",
        setup(Q) {
            const {
                t: o
            } = V(), w = U(), h = d([]), c = d(!1), C = d(!1), b = d(1), T = d(!1), k = d(1), R = q(() => T.value ? "" : o("noMoreThere")), i = async () => {
                let l;
                k.value == 1 ? l = await m(we({
                    pageNo: b.value,
                    pageSize: 20
                })) : l = await m(me({
                    pageNo: b.value,
                    pageSize: 20
                })), l ? (T.value = l.data.totalCount == 0, l.data.totalPage <= b.value ? C.value = !0 : C.value = !1, l.data.list && (h.value.push(...l.data.list), h.value.sort((p, P) => P.createDate - p.createDate)), b.value++) : C.value = !0, c.value = !1
            }, S = () => {
                w.push({
                    name: "DailyTasks"
                })
            };

            function N(l) {
                k.value = l, b.value = 1, h.value.length = 0, i()
            }
            return (l, p) => {
                const P = I("NavBar"),
                    L = I("van-sticky"),
                    G = I("svg-icon"),
                    z = I("van-list");
                return g(), y("div", nt, [u(P, {
                    title: l.$t("titlePickUpRecord"),
                    placeholder: !1,
                    "left-arrow": "",
                    onClickLeft: S
                }, null, 8, ["title"]), u(L, {
                    "offset-top": 49
                }, {
                    default: B(() => [t("div", lt, [t("button", {
                        class: A({
                            active: k.value == 1
                        }),
                        onClick: p[0] || (p[0] = r => N(1))
                    }, a(l.$t("actTip7")), 3), t("button", {
                        class: A({
                            active: k.value == 2
                        }),
                        onClick: p[1] || (p[1] = r => N(2))
                    }, a(l.$t("actTip8")), 3)])]),
                    _: 1
                }), u(z, {
                    loading: c.value,
                    "onUpdate:loading": p[2] || (p[2] = r => c.value = r),
                    finished: C.value,
                    "finished-text": R.value,
                    onLoad: i
                }, {
                    default: B(() => [t("div", ot, [(g(!0), y(F, null, J(h.value, r => (g(), y("div", {
                        class: "record-panel-item",
                        key: r.status
                    }, [t("h1", null, a(k.value == 1 ? l.$t("actTip5") : l.$t("actTip6")), 1), t("h2", null, [t("span", null, a(r.taskTitle), 1), t("span", it, a(r.taskTarget + "/" + r.taskTarget), 1)]), t("div", null, [t("span", null, a(r.createDate), 1), t("h3", null, [u(G, {
                        name: "activityWallet"
                    }), t("span", null, a(f(j)(r.awardAmount)), 1)])])]))), 128))])]),
                    _: 1
                }, 8, ["loading", "finished", "finished-text"]), T.value ? (g(), de(be, {
                    key: 0
                })) : D("v-if", !0)])
            }
        }
    });
const dt = K(ct, [
        ["__scopeId", "data-v-40b81b7f"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/activity/DailyTasks/Record/index.vue"]
    ]),
    gt = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: dt
    }, Symbol.toStringTag, {
        value: "Module"
    }));
export {
    gt as a, _t as i
};