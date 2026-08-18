import {
    H as w,
    T as C,
    r as u,
    B as S,
    x as a,
    a6 as L,
    C as U,
    a0 as A,
    I as f,
    J as D,
    R as d,
    K as s,
    an as M,
    au as c,
    P as V,
    O as p,
    aA as b,
    Q as r,
    at as $,
    M as I,
    N as P
} from "./common.modules-6e40a8be.js";
import {
    bV as n,
    cJ as j,
    _ as J
} from "./page-activity-ActivityDetail-dd640e64.js";
import {
    L as Q
} from "./page-activity-DailySignIn-ba87f2c6.js";
import "./page-turntable-assets-d6267459.js";
import "./native/index-c99be19a.js";
import "./en-cbb8c2f8.js";
import "./page-activity-Bonus-fb1756d3.js";
const T = {
        class: "subordinate__container"
    },
    q = {
        class: "subordinate__container-header"
    },
    O = {
        class: "subordinate__container-content"
    },
    E = w({
        __name: "index",
        setup(F) {
            const H = C();

            function k() {
                H.back()
            }
            const g = u(!0),
                Y = u(),
                t = S({
                    startDate: a(n().today.start * 1e3).format("YYYY-MM-DD HH:mm:ss"),
                    endDate: a(n().today.end * 1e3).format("YYYY-MM-DD HH:mm:ss"),
                    level: 1
                });
            let l = L("permission", null);
            l && (l = JSON.parse(l.value));
            const m = u([]),
                R = U(() => l ? l[16] : !0),
                h = new Date,
                y = new Date(h);
            y.setDate(y.getDate() - 1);
            const _ = u(0);
            return A(_, o => {
                switch (o) {
                    case 0:
                        t.startDate = a(n().today.start * 1e3).format("YYYY-MM-DD HH:mm:ss"), t.endDate = a(n().today.end * 1e3).format("YYYY-MM-DD HH:mm:ss");
                        break;
                    case 1:
                        t.startDate = a(n().yesterday.start * 1e3).format("YYYY-MM-DD HH:mm:ss"), t.endDate = a(n().yesterday.end * 1e3).format("YYYY-MM-DD HH:mm:ss");
                        break;
                    case 2:
                        t.startDate = a(n().thisMonth.start * 1e3).format("YYYY-MM-DD HH:mm:ss"), t.endDate = a(n().thisMonth.end * 1e3).format("YYYY-MM-DD HH:mm:ss");
                        break
                }
                Y.value.resetRefresh()
            }), (o, i) => {
                const x = f("NavBar"),
                    v = f("van-tab"),
                    B = f("van-tabs");
                return p(), D("div", T, [d(x, {
                    title: o.$t("addSubor"),
                    "left-arrow": "",
                    onClickLeft: k
                }, null, 8, ["title"]), s("div", q, [M(` <van-tabs class="top-tabBar" v-model:active="topActive" type="card" color="transparent" background="transparent"
				ref="tabsRef" ellipsis>
				<van-tab>
					<template #title> 直属下级 </template>
				</van-tab>
				<van-tab>
					<template #title> 全部下级 </template>
				</van-tab>
			</van-tabs> `), d(B, {
                    class: "footer-tabBar",
                    active: _.value,
                    "onUpdate:active": i[0] || (i[0] = e => _.value = e),
                    type: "card",
                    color: "transparent",
                    background: "transparent",
                    ref: "tabsRef",
                    ellipsis: ""
                }, {
                    default: c(() => [d(v, null, {
                        title: c(() => [b(r(o.$t("code9101")), 1)]),
                        _: 1
                    }), d(v, null, {
                        title: c(() => [b(r(o.$t("code9102")), 1)]),
                        _: 1
                    }), R.value ? (p(), $(v, {
                        key: 0
                    }, {
                        title: c(() => [b(r(o.$t("code9105")), 1)]),
                        _: 1
                    })) : M("v-if", !0)]),
                    _: 1
                }, 8, ["active"])]), d(Q, {
                    list: m.value,
                    "onUpdate:list": i[1] || (i[1] = e => m.value = e),
                    "page-query": t,
                    "onUpdate:pageQuery": i[2] || (i[2] = e => t = e),
                    api: V(j),
                    distance: 100,
                    ref_key: "listRef",
                    ref: Y,
                    "is-auto-load": g.value
                }, {
                    content: c(() => [s("div", O, [(p(!0), D(I, null, P(m.value, (e, N) => (p(), D("div", {
                        class: "subordinate__container-content__item ar-1px-b",
                        key: N
                    }, [s("div", null, [s("span", null, r(e.bindUserName), 1), s("span", null, "UID:" + r(e.bindUserID), 1)]), s("div", null, [s("span", null, r(o.$t("heroDirectSub")), 1), s("span", null, r(e.bindTime), 1)])]))), 128))])]),
                    _: 1
                }, 8, ["list", "page-query", "api", "is-auto-load"])])
            }
        }
    });
const te = J(E, [
    ["__scopeId", "data-v-221aa0df"],
    ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/promotion/Subordinate/index.vue"]
]);
export {
    te as
    default
};