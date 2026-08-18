import {
    H as L,
    A as B,
    r as g,
    T as N,
    D as P,
    I as x,
    J as p,
    R as m,
    P as i,
    au as E,
    O as r,
    M as G,
    N as U,
    K as e,
    an as h,
    Q as l,
    a1 as T,
    at as C,
    aX as M,
    aD as R,
    n as A
} from "./common.modules-6e40a8be.js";
import {
    a4 as V,
    G as z,
    aW as $,
    aX as Q,
    B as q,
    aY as H,
    A as X,
    aZ as S,
    _ as j,
    a3 as F
} from "./page-activity-ActivityDetail-dd640e64.js";
import {
    L as J
} from "./page-activity-DailySignIn-ba87f2c6.js";
const K = {
        class: "sysMessage__container"
    },
    Y = {
        class: "sysMessage__container-msgWrapper__item-title"
    },
    Z = {
        class: "sysMessage__container-msgWrapper__item-time"
    },
    ee = {
        class: "sysMessage__container-msgWrapper__item-content"
    },
    se = L({
        __name: "index",
        setup(O) {
            const {
                t: n
            } = B(), {
                setLoading: c
            } = V(), _ = g(), s = z(), v = N(), f = g(!1), o = g([]), D = $(), y = g({
                pageSize: 25
            });

            function w() {
                v.back()
            }
            async function I() {
                const u = $();
                await Q({
                    state: 1
                }).then(t => {
                    t && u.setReadState(!0)
                }).catch(t => {})
            }

            function W(u) {
                T({
                    title: n("warning"),
                    message: n("warningTxt1")
                }).then(async () => {
                    if (await X(S({
                            messageID: u.messageID,
                            state: 2
                        }))) {
                        let k = o.value;
                        o.value = k.filter(d => d.messageID !== u.messageID)
                    }
                })
            }
            const b = s.getUserInfo;
            return P(async () => {
                c(!0), await I(), c(!1), _.value.resetRefresh(), b.unRead = 0, s.setUserInfo({ ...b
                }), D.setReadState(!0)
            }), (u, t) => {
                const k = x("NavBar"),
                    d = x("svg-icon");
                return r(), p("div", K, [m(k, {
                    title: i(n)("notifications"),
                    backgroundColor: "#f7f8ff",
                    "left-arrow": "",
                    onClickLeft: w
                }, null, 8, ["title"]), m(J, {
                    ref_key: "msgWrapperRef",
                    ref: _,
                    list: o.value,
                    "onUpdate:list": t[0] || (t[0] = a => o.value = a),
                    "page-query": y.value,
                    "onUpdate:pageQuery": t[1] || (t[1] = a => y.value = a),
                    api: i(H),
                    distance: 100,
                    isAutoLoad: f.value
                }, {
                    content: E(() => [(r(!0), p(G, null, U(o.value, a => (r(), p("div", {
                        class: "sysMessage__container-msgWrapper__item",
                        key: a.messageID
                    }, [e("div", Y, [h(' <component :is="item.state === 0 ? icons.messageIconRed : icons.messageIconIsRead" /> '), e("div", null, [m(d, {
                        class: "svg",
                        name: a.state === 0 ? "messageIconRed" : "notification"
                    }, null, 8, ["name"]), e("span", null, l(i(q)(a.title, 20)), 1)]), m(d, {
                        class: "svg",
                        name: "messageGarbage",
                        onClick: ce => W(a)
                    }, null, 8, ["onClick"]), h(` <component
							:is="icons.messageGarbage"
							@click="($event: Event) => { $event.stopPropagation(); onDeleteClick(item) }"
						/> `)]), e("div", Z, l(a.addTime), 1), e("div", ee, l(a.messages), 1)]))), 128))]),
                    _: 1
                }, 8, ["list", "page-query", "api", "isAutoLoad"])])
            }
        }
    });
const ae = j(se, [
        ["__scopeId", "data-v-8084bf25"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/home/Messages/index.vue"]
    ]),
    me = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: ae
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    te = {
        class: "messageDetail__container content"
    },
    ne = {
        class: "messageDetail__container-wrapper"
    },
    oe = {
        class: "messageDetail__container-title"
    },
    ie = {
        class: "messageDetail__container-content"
    },
    re = L({
        __name: "index",
        setup(O) {
            const {
                t: n
            } = B(), c = F(), _ = N(), s = g({}), v = R(() => A(() =>
                import ("./messageIconNoDot-d730a40c.js"), ["assets/js/messageIconNoDot-d730a40c.js", "assets/js/common.modules-6e40a8be.js", "assets/css/common-05d2aa17.css", "assets/js/page-activity-ActivityDetail-dd640e64.js", "assets/js/page-turntable-assets-d6267459.js", "assets/js/native/index-c99be19a.js", "assets/js/en-cbb8c2f8.js", "assets/css/page-activity-ActivityDetail-a597c4a3.css"])), f = R(() => A(() =>
                import ("./messageGarbage-a2d136b6.js"), ["assets/js/messageGarbage-a2d136b6.js", "assets/js/common.modules-6e40a8be.js", "assets/css/common-05d2aa17.css", "assets/js/page-activity-ActivityDetail-dd640e64.js", "assets/js/page-turntable-assets-d6267459.js", "assets/js/native/index-c99be19a.js", "assets/js/en-cbb8c2f8.js", "assets/css/page-activity-ActivityDetail-a597c4a3.css"]));

            function o() {
                _.back()
            }

            function D() {
                T({
                    title: n("warning"),
                    message: n("warningTxt1")
                }).then(() => {
                    S({
                        messageID: s.value.messageID,
                        state: 2
                    }), _.back()
                })
            }
            return P(async () => {
                s.value = c.getMessagesDetail, s.value.state !== 1 && (await S({
                    messageID: s.value.messageID,
                    state: 1
                }), c.setMessageDetail({ ...s.value,
                    state: 1
                }))
            }), (y, w) => {
                const I = x("NavBar");
                return r(), p("div", te, [m(I, {
                    "left-arrow": "",
                    onClickLeft: o,
                    title: i(n)("notificationDetails")
                }, null, 8, ["title"]), e("div", ne, [e("div", oe, [e("div", null, [e("div", null, [(r(), C(M(i(v)))), e("span", null, l(s.value.title), 1)]), e("span", null, l(s.value.addTime), 1)]), (r(), C(M(i(f)), {
                    onClick: D
                }))]), e("div", ie, l(s.value.messages), 1)])])
            }
        }
    });
const le = j(re, [
        ["__scopeId", "data-v-e5380132"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/home/Messages/MessageDetail/index.vue"]
    ]),
    de = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: le
    }, Symbol.toStringTag, {
        value: "Module"
    }));
export {
    de as a, me as i
};