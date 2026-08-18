import {
    H as C,
    A as j,
    T as P,
    r as f,
    C as F,
    D as N,
    I,
    J as c,
    R as k,
    P as h,
    K as e,
    Q as s,
    M as m,
    N as A,
    O as _,
    ao as L,
    aA as w,
    aB as x,
    aC as D,
    q as M,
    au as O
} from "./common.modules-6e40a8be.js";
import {
    c1 as z,
    c as R,
    A as B,
    c2 as V,
    _ as S,
    c3 as G,
    N as U,
    c4 as q
} from "./page-activity-ActivityDetail-dd640e64.js";
import {
    r as E
} from "./page-activity-DailySignIn-ba87f2c6.js";
const H = g => (x("data-v-b733e3c6"), g = g(), D(), g),
    J = {
        class: "bonus-header"
    },
    K = {
        class: "title left"
    },
    Q = {
        class: "bonus-header-flex"
    },
    W = {
        class: "tip left"
    },
    X = {
        class: "tip left"
    },
    Y = {
        class: "tip left"
    },
    Z = {
        class: "time left"
    },
    ee = {
        class: "nav"
    },
    se = {
        class: "bonus-container"
    },
    te = {
        class: "left"
    },
    ne = {
        class: "right"
    },
    ie = {
        class: "detail"
    },
    ae = {
        class: "text"
    },
    oe = {
        class: "people"
    },
    le = {
        class: "detail"
    },
    de = {
        class: "text"
    },
    re = {
        class: "num"
    },
    ce = H(() => e("div", {
        class: "line"
    }, null, -1)),
    _e = {
        class: "task"
    },
    ue = {
        class: "peopleval"
    },
    ve = {
        class: "text"
    },
    pe = {
        class: "rechargeval"
    },
    he = {
        class: "text"
    },
    $e = ["onClick"],
    ge = C({
        __name: "index",
        setup(g) {
            const {
                t: o
            } = j(), u = P(), d = f(), v = F(() => {
                var t, n, b;
                if ((t = d.value) != null && t.taskList && ((n = d.value) != null && n.taskList.length)) {
                    const {
                        beginDate: y = "",
                        endDate: i = ""
                    } = (b = d.value) == null ? void 0 : b.taskList[0];
                    return `${y.split(" ")[0]} - ${i.split(" ")[0]}`
                }
                return ""
            }), $ = async () => {
                const t = await z();
                d.value = t
            };
            async function a(t) {
                const n = await B(V({
                    taskId: t.taskID
                }));
                M(o("code" + n.msgCode)), $()
            }

            function l(t) {
                t.isFinshed && t.isReceive === 0 && a(t)
            }
            const p = t => t.isFinshed ? t.isReceive == 0 ? o("receive") : o("claimed") : o("undone"),
                r = t => {
                    u.push({
                        name: t
                    })
                };
            return N(() => {
                $()
            }), (t, n) => {
                var y;
                const b = I("NavBar");
                return _(), c(m, null, [k(b, {
                    title: t.$t("invitationBonus"),
                    backgroundColor: "linear-gradient(90deg, #FB5C5B 0%, #FF988C 100%)!important",
                    "left-arrow": "",
                    onClickLeft: n[0] || (n[0] = i => h(u).go(-1))
                }, null, 8, ["title"]), e("div", J, [e("div", K, s(t.$t("inviteFriendRecharge")), 1), e("div", Q, [e("div", null, [e("div", W, s(t.$t("inviteTip1")), 1), e("div", X, s(t.$t("inviteTip2")), 1), e("div", Y, s(t.$t("inviteTip3")), 1), e("div", Z, s(v.value), 1)])]), e("div", ee, [e("div", {
                    class: "rule",
                    onClick: n[1] || (n[1] = i => r("InvitationBonus-Rule"))
                }, s(t.$t("inviteRule")), 1), e("div", {
                    class: "record",
                    onClick: n[2] || (n[2] = i => r("InvitationBonus-Record"))
                }, s(t.$t("inviteRecord")), 1)])]), e("div", se, [(_(!0), c(m, null, A((y = d.value) == null ? void 0 : y.taskList, (i, T) => (_(), c("div", {
                    key: T,
                    class: "bonus-items"
                }, [e("div", {
                    class: L(["head", {
                        isFinshed: i.isFinshed
                    }])
                }, [e("div", te, [w(s(t.$t("award")) + " ", 1), e("div", null, s(T + 1), 1)]), e("div", ne, s(h(R)(i.taskAmount)), 1)], 2), e("div", ie, [e("div", ae, s(t.$t("invitationMember")), 1), e("div", oe, s(i.taskPeople), 1)]), e("div", le, [e("div", de, s(t.$t("rechargePerPerson")), 1), e("div", re, s(h(R)(i.rechargeAmount)), 1)]), ce, e("div", _e, [e("div", null, [e("div", ue, s(`${i.efficientPeople} / ${i.taskPeople}`), 1), e("div", ve, s(t.$t("invitationMember")), 1)]), e("div", null, [e("div", pe, s(`${i.rechargePeople} / ${i.taskRechargePeople}`), 1), e("div", he, s(t.$t("rechargeNumber")), 1)])]), e("div", {
                    class: L(["btn", {
                        active: i.isFinshed && i.isReceive === 0
                    }]),
                    onClick: Ve => l(i)
                }, s(p(i)), 11, $e)]))), 128))])], 64)
            }
        }
    });
const fe = S(ge, [
        ["__scopeId", "data-v-b733e3c6"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/main/InvitationBonus/index.vue"]
    ]),
    Ee = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: fe
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    me = {
        class: "container"
    },
    ke = {
        class: "item"
    },
    Re = {
        class: "head"
    },
    be = {
        class: "name"
    },
    ye = {
        class: "uid"
    },
    we = {
        class: "line"
    },
    Ie = {
        class: "time"
    },
    Ce = {
        class: "line"
    },
    Pe = {
        class: "amount"
    },
    Ae = C({
        __name: "index",
        setup(g) {
            const o = f(!1),
                u = f(!1),
                d = P(),
                v = f(1),
                $ = f([]),
                a = async () => {
                    const l = await B(G({
                        pageSize: 20,
                        pageNo: v.value
                    }));
                    l.code === 0 ? ($.value.push(...l.data.data), l.data.totalPage <= v.value && (u.value = !0), v.value++) : u.value = !0, o.value = !1
                };
            return (l, p) => {
                const r = I("NavBar"),
                    t = I("van-list");
                return _(), c(m, null, [k(r, {
                    title: l.$t("inviteRecord"),
                    "left-arrow": "",
                    onClickLeft: p[0] || (p[0] = n => h(d).go(-1))
                }, null, 8, ["title"]), e("div", me, [k(t, {
                    loading: o.value,
                    "onUpdate:loading": p[1] || (p[1] = n => o.value = n),
                    finished: u.value,
                    "finished-text": l.$t("noMoreThere"),
                    onLoad: a
                }, {
                    default: O(() => [(_(!0), c(m, null, A($.value, n => (_(), c("div", ke, [e("div", Re, [e("span", be, s(n.userName), 1), w(), e("span", ye, "UID:" + s(n.userID), 1)]), e("div", we, [w(s(l.$t("registerTime")), 1), e("span", Ie, s(n.createTime), 1)]), e("div", Ce, [w(s(l.$t("rechageAmount")), 1), e("span", Pe, s(h(R)(n.rechargeAmount_All)), 1)])]))), 256))]),
                    _: 1
                }, 8, ["loading", "finished", "finished-text"])])], 64)
            }
        }
    });
const Be = S(Ae, [
        ["__scopeId", "data-v-67e25db3"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/main/InvitationBonus/Record/index.vue"]
    ]),
    He = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Be
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Se = {
        class: "container"
    },
    Te = {
        class: "tip"
    },
    Le = {
        class: "tip"
    },
    Ne = {
        class: "dailySignInRules__container-hero"
    },
    je = {
        class: "dailySignInRules__container-hero__wrapper"
    },
    Fe = {
        class: "dailySignInRules__container-hero__wrapper-titlebox"
    },
    xe = {
        class: "dailySignInRules__container-hero__wrapper-title"
    },
    De = {
        class: "dailySignInRules__container-hero__wrapper-title"
    },
    Me = {
        class: "dailySignInRules__container-hero__wrapper-title"
    },
    Oe = C({
        __name: "index",
        setup(g) {
            const {
                t: o
            } = U.global, u = P(), d = [o("iRule4"), o("iRule5"), o("iRule6"), o("iRule7")], v = f([]), $ = async () => {
                const a = await B(q());
                v.value = a.data.taskList || []
            };
            return N(() => {
                $()
            }), (a, l) => {
                const p = I("NavBar");
                return _(), c(m, null, [k(p, {
                    title: a.$t("inviteRule"),
                    "left-arrow": "",
                    onClickLeft: l[0] || (l[0] = r => h(u).go(-1))
                }, null, 8, ["title"]), e("div", Se, [e("div", Te, s(a.$t("iRule1")), 1), e("div", Le, s(a.$t("iRule2")), 1)]), e("div", Ne, [e("div", je, [e("div", Fe, [e("div", xe, s(a.$t("iRule3")), 1), e("div", De, s(a.$t("rechageAmount")), 1), e("div", Me, s(a.$t("winTips5")), 1)]), e("ul", null, [(_(!0), c(m, null, A(v.value, (r, t) => (_(), c("li", {
                    key: t
                }, [e("div", null, s(r.taskPeople + a.$t("people")), 1), e("div", null, s(h(R)(r.rechargeAmount)), 1), e("div", null, s(h(R)(r.taskAmount)), 1)]))), 128))])])]), k(E, {
                    name: a.$t("rule"),
                    tiplist: d
                }, null, 8, ["name"])], 64)
            }
        }
    });
const ze = S(Oe, [
        ["__scopeId", "data-v-08f58021"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/main/InvitationBonus/Rule/index.vue"]
    ]),
    Je = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: ze
    }, Symbol.toStringTag, {
        value: "Module"
    }));
export {
    He as a, Je as b, Ee as i
};