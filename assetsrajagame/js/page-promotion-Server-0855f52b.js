import {
    H as p,
    D as u,
    I as m,
    az as f,
    J as y,
    K as t,
    R as o,
    P as e,
    aw as g,
    O as k,
    B
} from "./common.modules-6e40a8be.js";
import {
    a1 as h,
    _ as x
} from "./page-activity-ActivityDetail-dd640e64.js";
const L = {
        class: "customer-container"
    },
    $ = {
        class: "customer-container-header"
    },
    O = {
        class: "customer-container-header-belly"
    },
    j = {
        alt: ""
    },
    w = p({
        __name: "index",
        setup(C) {
            const {
                onItemClick: s,
                goBack: n,
                getIcons: a,
                getList: i,
                ContactList: r,
                List: c
            } = h({
                ServerType: 1
            });
            return u(() => {
                i()
            }), (l, d) => {
                const _ = m("NavBar"),
                    v = f("lazy");
                return k(), y("div", L, [t("div", $, [o(_, {
                    title: l.$t("poxyServer"),
                    class: "main",
                    "left-arrow": "",
                    onClickLeft: e(n)
                }, null, 8, ["title", "onClickLeft"]), t("div", O, [g(t("img", j, null, 512), [
                    [v, e(a)("promotion", "serverbg")]
                ])])]), o(e(c), {
                    list: e(r),
                    onOnClick: e(s)
                }, null, 8, ["list", "onOnClick"])])
            }
        }
    });
const I = x(w, [
        ["__scopeId", "data-v-63a4fda1"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/promotion/Server/index.vue"]
    ]),
    V = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: I
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    z = {
        class: "customer-container"
    },
    N = {
        class: "customer-container-header"
    },
    P = {
        class: "customer-container-header-belly"
    },
    T = {
        alt: ""
    },
    D = p({
        __name: "index",
        setup(C) {
            const {
                goBack: s,
                onClickUrl: n,
                CollectionList: a,
                getServiceList: i,
                getIcons: r,
                List: c
            } = h({
                ServerType: 1
            }), l = history.state.itemId, d = B({
                typeId: l
            });
            return u(async () => {
                i(d)
            }), (_, v) => {
                const S = m("NavBar"),
                    b = f("lazy");
                return k(), y("div", z, [t("div", N, [o(S, {
                    title: _.$t("poxyServer"),
                    class: "main",
                    "left-arrow": "",
                    onClickLeft: e(s)
                }, null, 8, ["title", "onClickLeft"]), t("div", P, [g(t("img", T, null, 512), [
                    [b, e(r)("promotion", "serverbg")]
                ])])]), o(e(c), {
                    list: e(a),
                    onOnClick: e(n)
                }, null, 8, ["list", "onOnClick"])])
            }
        }
    });
const M = x(D, [
        ["__scopeId", "data-v-49bd7182"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/promotion/Server/ServiceCollection/index.vue"]
    ]),
    E = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: M
    }, Symbol.toStringTag, {
        value: "Module"
    }));
export {
    E as a, V as i
};