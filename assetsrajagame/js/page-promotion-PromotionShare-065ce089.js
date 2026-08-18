import {
    H as R,
    T as N,
    U as H,
    A as j,
    r as u,
    C as y,
    D as M,
    I as U,
    J as p,
    R as _,
    K as t,
    Q as o,
    au as k,
    P as i,
    aA as v,
    an as l,
    b3 as V,
    t as O,
    n as D,
    O as m,
    M as F,
    N as q,
    a$ as J,
    b0 as z
} from "./common.modules-6e40a8be.js";
import {
    y as I,
    L as S,
    A as G,
    cH as K,
    g as $,
    au as Q,
    _ as W
} from "./page-activity-ActivityDetail-dd640e64.js";
import "./page-turntable-assets-d6267459.js";
import "./native/index-c99be19a.js";
import "./en-cbb8c2f8.js";
const X = {
        class: "promotionShare__container"
    },
    Y = {
        class: "promotionShare__container-tips"
    },
    Z = ["id"],
    x = {
        class: "sContent"
    },
    ee = {
        class: "head1"
    },
    te = ["innerHTML"],
    oe = {
        class: "head3"
    },
    ne = ["src"],
    ae = ["src"],
    se = ["innerHTML"],
    ie = ["id"],
    re = {
        class: "promotionShare__container-slogan"
    },
    le = {
        class: "promotionShare__container-buttons"
    },
    de = R({
        __name: "index",
        setup(ce) {
            const b = N();
            H();
            const {
                t: C
            } = j(), g = u(0), h = u(""), f = u(!1);
            let d = u("");
            const L = e => {},
                P = e => {
                    g.value = e.activeIndex, console.log(e.activeIndex)
                },
                A = () => {
                    b.back()
                };
            y(() => I().getProjectLogo), y(() => I().getProjectName);
            const T = () => {
                S(d.value.toString())
            };
            async function B() {
                const e = await G(K());
                if (console.log("res: ", e.data.url, window.location.origin), e) {
                    h.value = e.data.landingPageUrl, f.value = e.data.isLandingPageEnabled, e.data.url.startsWith("http") ? d.value = e.data.url : d.value = window.location.href.substring(0, window.location.href.lastIndexOf("/#/") + 2) + "/" + e.data.url.substring(e.data.url.lastIndexOf("re"), e.data.url.length);
                    for (let n = 1; n <= 3; n++) V.toCanvas(document.getElementById("qr-code" + n), d.value, s => {
                        s && console.error(s)
                    })
                }
            }
            const E = async e => {
                var n = document.getElementById(e);
                const s = O({
                        message: C("loading"),
                        duration: 0,
                        forbidClick: !0
                    }),
                    a = await D(() =>
                        import ("./common.modules-6e40a8be.js").then(r => r.cw), ["assets/js/common.modules-6e40a8be.js", "assets/css/common-05d2aa17.css"]),
                    w = a.default || a;
                w && w.toPng(n).then(r => {
                    const c = document.createElement("a");
                    c.href = r, c.download = "share.jpeg", document.body.appendChild(c), c.click(), s.close()
                }).catch(r => {
                    s.close(), console.error("Error generating image:", r)
                })
            };
            return M(() => {
                B()
            }), (e, n) => {
                const s = U("NavBar");
                return m(), p("div", X, [_(s, {
                    title: e.$t("titleInvite"),
                    "left-arrow": "",
                    onClickLeft: A
                }, null, 8, ["title"]), t("div", Y, [t("p", null, o(e.$t("tipSwipeToPickBrochure")), 1)]), _(i(z), {
                    class: "my-swipe",
                    slidesPerView: "auto",
                    centeredSlides: !0,
                    "space-between": 20,
                    onSwiper: L,
                    onSlideChange: P
                }, {
                    default: k(() => [(m(), p(F, null, q(3, a => _(i(J), {
                        key: a
                    }, {
                        default: k(() => [t("div", {
                            class: "promotionShare__container-swiper",
                            id: "share" + (a - 1)
                        }, [l(` <img v-lazy="getIcons('promotion/promotionShare', 'poster')" /> `), t("div", x, [l('						<img class="logo" data-html2canvas-ignore :src="projectIcon" alt="" />'), t("div", ee, [t("div", null, o(e.$t("fairAndJust")), 1), t("div", null, o(e.$t("openAndTransparent")), 1)]), t("div", {
                            class: "head2",
                            innerHTML: e.$t("fullOddsReturnRate")
                        }, null, 8, te), t("div", oe, [t("div", null, [t("img", {
                            class: "logo",
                            src: i($)("promotion", "bank"),
                            alt: ""
                        }, null, 8, ne), v(" " + o(e.$t("financialSecurity")), 1)]), t("div", null, [t("img", {
                            class: "logo",
                            src: i($)("promotion", "trucktick"),
                            alt: ""
                        }, null, 8, ae), v(" " + o(e.$t("withdrawFast")), 1)])]), t("div", {
                            class: "head4",
                            innerHTML: e.$t("highestRebate", [85])
                        }, null, 8, se)]), t("canvas", {
                            id: "qr-code" + a
                        }, null, 8, ie)], 8, Z)]),
                        _: 2
                    }, 1024)), 64))]),
                    _: 1
                }), t("div", re, [t("p", null, o(e.$t("inviteFriends")), 1), t("p", null, [v(o(e.$t("divideBonus")) + " ", 1), t("span", null, o(e.$t("tip10billion")), 1), v(" " + o(e.$t("commission")), 1)])]), t("div", le, [i(Q)() ? l("v-if", !0) : (m(), p("div", {
                    key: 0,
                    class: "share",
                    onClick: n[0] || (n[0] = a => E("share" + g.value))
                }, o(e.$t("shareInvitationPoster")), 1)), t("div", {
                    class: "cpy",
                    onClick: T
                }, o(e.$t("copyInvitationLink")), 1), f.value ? (m(), p("div", {
                    key: 1,
                    class: "cpy",
                    onClick: n[1] || (n[1] = a => i(S)(h.value))
                }, o(e.$t("clanding")), 1)) : l("v-if", !0), l(" <div>{{ $t('copyInvitationLink') }}</div> ")])])
            }
        }
    });
const ge = W(de, [
    ["__scopeId", "data-v-3b74cce6"],
    ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/promotion/PromotionShare/index.vue"]
]);
export {
    ge as
    default
};