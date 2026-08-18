import {
    H as f,
    T as g,
    I as l,
    az as $,
    J as y,
    K as t,
    R as s,
    P as u,
    aw as w,
    an as v,
    Q as p,
    O as x,
    A,
    r as m,
    D as I
} from "./common.modules-6e40a8be.js";
import {
    b as z,
    _ as P,
    A as b,
    bI as h,
    bJ as j
} from "./page-activity-ActivityDetail-dd640e64.js";
const B = {
        class: "about-container"
    },
    C = {
        class: "about-container-header"
    },
    N = {
        class: "about-container-header-belly"
    },
    T = {
        alt: ""
    },
    D = {
        class: "about-container-content"
    },
    L = {
        class: "about-container-content-item-title"
    },
    M = {
        class: "about-container-content-item-title"
    },
    O = f({
        __name: "index",
        setup(k) {
            const a = g();

            function i(o) {
                a.push({
                    name: "About-AboutDetail",
                    state: {
                        paramValue: o
                    }
                })
            }
            return (o, e) => {
                const c = l("NavBar"),
                    n = l("svg-icon"),
                    r = l("van-icon"),
                    _ = $("lazy");
                return x(), y("div", B, [t("div", C, [s(c, {
                    title: `${o.$t("aboutTitle")}`,
                    class: "main",
                    "left-arrow": "",
                    onClickLeft: e[0] || (e[0] = d => u(a).go(-1))
                }, null, 8, ["title"]), t("div", N, [w(t("img", T, null, 512), [
                    [_, u(z)("main", "aboutBg")]
                ])])]), t("div", D, [t("div", {
                    class: "about-container-content-item ar-1px-b",
                    onClick: e[1] || (e[1] = d => i("Protocols"))
                }, [t("div", L, [s(n, {
                    name: "privacyIcon"
                }), v(` <img v-lazy="getIcons('main', 'privacyIcon')" alt="" /> `), t("span", null, p(o.$t("pravicyProtocal")), 1)]), s(r, {
                    name: "arrow",
                    size: "18px",
                    color: "var(--text_color_L2)"
                })]), t("div", {
                    class: "about-container-content-item ar-1px-b",
                    onClick: e[2] || (e[2] = d => i("Agreement"))
                }, [t("div", M, [s(n, {
                    name: "riskProtocal"
                }), v(` <img v-lazy="getIcons('main', 'riskProtocal')" alt="" /> `), t("span", null, p(o.$t("riskProtocal")), 1)]), s(r, {
                    name: "arrow",
                    size: "18px",
                    color: "var(--text_color_L2)"
                })])])])
            }
        }
    });
const R = P(O, [
        ["__scopeId", "data-v-6616fdfe"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/main/About/index.vue"]
    ]),
    K = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: R
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    S = {
        class: "about-container"
    },
    V = ["innerHTML"],
    H = f({
        __name: "index",
        setup(k) {
            const {
                t: a
            } = A(), i = m(a("pravicyProtocal")), o = g(), e = history.state.paramValue, c = m();
            return I(async () => {
                i.value = a(e === "Protocols" ? "pravicyProtocal" : "riskProtocal");
                const n = e === "Protocols" ? await b(h()) : await b(j());
                n && (c.value = e === "Protocols" ? n.data.protocols : n.data.agreement)
            }), (n, r) => {
                const _ = l("NavBar");
                return x(), y("div", S, [s(_, {
                    title: i.value,
                    "left-arrow": "",
                    onClickLeft: r[0] || (r[0] = d => u(o).go(-1))
                }, null, 8, ["title"]), t("div", {
                    class: "about-container-content",
                    innerHTML: c.value
                }, null, 8, V)])
            }
        }
    });
const G = P(H, [
        ["__scopeId", "data-v-19d4c048"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/main/About/AboutDetail/index.vue"]
    ]),
    Q = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: G
    }, Symbol.toStringTag, {
        value: "Module"
    }));
export {
    Q as a, K as i
};