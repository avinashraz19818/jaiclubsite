import {
    H as u,
    A as p,
    T as f,
    B as m,
    I as b,
    J as k,
    R as v,
    P as n,
    K as e,
    aw as g,
    aE as h,
    Q as c,
    v as w,
    G as x,
    O as B
} from "./common.modules-6e40a8be.js";
import {
    A as y,
    bU as T,
    g as A,
    _ as I
} from "./page-activity-ActivityDetail-dd640e64.js";
import "./page-turntable-assets-d6267459.js";
import "./native/index-c99be19a.js";
import "./en-cbb8c2f8.js";
const R = {
        class: "feedback-container"
    },
    S = {
        class: "feedback-container-content"
    },
    $ = {
        class: "feedback-container-content-text"
    },
    C = {
        class: "feedback-container-content-text-wrapper"
    },
    F = ["placeholder"],
    N = {
        class: "feedback-container-content-describe"
    },
    M = ["src"],
    P = {
        class: "feedback-container-footer"
    },
    V = u({
        __name: "index",
        setup(j) {
            const {
                t: o
            } = p(), i = f(), d = o("feedbackPhTXT"), s = m({
                content: ""
            });
            async function l() {
                if (!s.content) {
                    w({
                        message: o("feedbackMsg"),
                        wordBreak: "break-word"
                    });
                    return
                }
                await y(T(s)) && (x(o("submitSuccess")), i.go(-1))
            }
            return (t, a) => {
                const _ = b("NavBar");
                return B(), k("div", R, [v(_, {
                    title: t.$t("feedback"),
                    "left-arrow": "",
                    onClickLeft: a[0] || (a[0] = r => n(i).go(-1))
                }, null, 8, ["title"]), e("div", S, [e("div", $, [e("div", C, [g(e("textarea", {
                    "onUpdate:modelValue": a[1] || (a[1] = r => s.content = r),
                    name: "feedback",
                    id: "",
                    cols: "30",
                    rows: "10",
                    placeholder: n(d)
                }, null, 8, F), [
                    [h, s.content]
                ])])]), e("div", N, [e("h5", null, c(t.$t("tipAcessableFeedback")), 1), e("h5", null, c(t.$t("tipWinMysteryRewards")), 1), e("div", null, [e("img", {
                    src: n(A)("main", "feedbackImg"),
                    alt: ""
                }, null, 8, M)])])]), e("div", P, [e("button", {
                    onClick: l
                }, c(t.$t("submit")), 1)])])
            }
        }
    });
const H = I(V, [
    ["__scopeId", "data-v-00fab4aa"],
    ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/main/Feedback/index.vue"]
]);
export {
    H as
    default
};