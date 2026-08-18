import {
    H as s,
    T as i,
    r,
    D as d,
    I as c,
    J as _,
    R as l,
    P as u,
    K as p,
    O as m
} from "./common.modules-6e40a8be.js";
import {
    A as f,
    c0 as v,
    _ as g
} from "./page-activity-ActivityDetail-dd640e64.js";
import "./page-turntable-assets-d6267459.js";
import "./native/index-c99be19a.js";
import "./en-cbb8c2f8.js";
const x = {
        class: "guide-container"
    },
    k = ["innerHTML"],
    w = s({
        __name: "index",
        setup(y) {
            const a = i(),
                t = r();
            return d(async () => {
                const e = await f(v());
                e && (t.value = e.data.playingGuide)
            }), (e, n) => {
                const o = c("NavBar");
                return m(), _("div", x, [l(o, {
                    title: e.$t("guideTitle"),
                    "left-arrow": "",
                    onClickLeft: n[0] || (n[0] = B => u(a).go(-1))
                }, null, 8, ["title"]), p("div", {
                    class: "guide-container-content",
                    innerHTML: t.value
                }, null, 8, k)])
            }
        }
    });
const T = g(w, [
    ["__scopeId", "data-v-99f1dd99"],
    ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/main/Guide/index.vue"]
]);
export {
    T as
    default
};