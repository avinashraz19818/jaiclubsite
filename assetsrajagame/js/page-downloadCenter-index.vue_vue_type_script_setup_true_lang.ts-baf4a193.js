import {
    H as F,
    T as I,
    r as f,
    D as q,
    I as A,
    J as m,
    R as s,
    K as n,
    aA as C,
    Q as v,
    P as x,
    M as b,
    N as G,
    an as H,
    aB as M,
    aC as O,
    O as k,
    v as R
} from "./common.modules-6e40a8be.js";
import {
    aE as T,
    as as g,
    at as h,
    A as D,
    aF as V,
    G as J,
    aG as K,
    N as Q
} from "./page-activity-ActivityDetail-dd640e64.js";
const W = l => (M("data-v-887c2eae"), l = l(), O(), l),
    j = {
        class: "download-center"
    },
    z = W(() => n("div", {
        class: "banner"
    }, null, -1)),
    X = ["onClick"],
    Y = ["src"],
    Z = {
        class: "text"
    },
    ae = F({
        __name: "index",
        setup(l) {
            const {
                PWA: _
            } = T(), t = I(), E = () => {
                t.back()
            }, i = f(""), r = f([]), c = f(null), d = f(null), p = "ar008";
            console.log("Entrance Name:", p);
            const u = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream,
                N = () => {
                    if (window.gtag && window.gtag("event", "quick_down_click"), g()) {
                        h(`${window.location.origin}/download/${p}/quick.apk`);
                        return
                    }
                    u ? t.push("/downloadCenter/ios") : _.value.canIUse ? _.value.download && _.value.download() : S()
                },
                S = async () => {
                    const e = `${window.location.origin}/download/${p}/quick.apk`;
                    try {
                        if (!(await fetch(e, {
                                method: "HEAD",
                                cache: "no-store"
                            })).ok) throw new Error("File not found");
                        if (g()) {
                            h(e);
                            return
                        }
                        const o = document.createElement("a");
                        o.href = e, o.download = "quick.apk", document.body.appendChild(o), o.click(), document.body.removeChild(o)
                    } catch (a) {
                        console.error("Download failed:", a), t.push("/downloadCenter/empty")
                    }
                },
                U = async () => {
                    let e = `${window.location.origin}/download/${p}/full.apk`;
                    if (u)
                        if (i.value) {
                            window.open(i.value, "_blank");
                            return
                        } else {
                            t.push("/downloadCenter/empty");
                            return
                        }
                    try {
                        if (!(await fetch(e, {
                                method: "HEAD",
                                cache: "no-store"
                            })).ok) throw new Error("File not found");
                        if (window.gtag && window.gtag("event", "full_down_click"), g()) {
                            h(e);
                            return
                        }
                        const o = document.createElement("a");
                        o.href = e, o.download = "full.apk", document.body.appendChild(o), o.click(), document.body.removeChild(o)
                    } catch (a) {
                        console.error("Download failed:", a), t.push("/downloadCenter/empty")
                    }
                },
                L = async e => {
                    if (!/iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream) {
                        if (g()) {
                            h(e);
                            return
                        }
                        window.open(e, "_blank");
                        return
                    } else {
                        R(Q.global.t("downloadFileiOSError"));
                        return
                    }
                },
                $ = () => {
                    c.value && d.value && (c.value.classList.toggle("open"), c.value.classList.contains("open") ? d.value.className = "app-list open" : d.value.className = "app-list")
                },
                P = async () => {
                    const e = await D(V());
                    e.data.iosUrl ? i.value = e.data.iosUrl : i.value = ""
                },
                B = async () => {
                    if (!J().getToken) {
                        r.value = [];
                        return
                    }
                    const o = await D(K());
                    o.data && Array.isArray(o.data) && (r.value = o.data)
                };
            return q(() => {
                B(), u && P()
            }), (e, a) => {
                const o = A("NavBar"),
                    w = A("svg-icon");
                return k(), m(b, null, [s(o, {
                    title: e.$t("e1"),
                    "left-arrow": "",
                    onClickLeft: E
                }, null, 8, ["title"]), n("div", j, [z, n("div", {
                    class: "btn1",
                    onClick: N
                }, [s(w, {
                    name: "ac_fast"
                }), C(v(e.$t("e2")), 1)]), n("div", {
                    class: "btn2",
                    onClick: U
                }, [s(w, {
                    name: "ac_download"
                }), C(v(e.$t("e3")), 1)]), !x(u) && r.value.length ? (k(), m(b, {
                    key: 0
                }, [n("div", {
                    class: "btn3 open",
                    ref_key: "btn3",
                    ref: c,
                    onClick: $
                }, [s(w, {
                    name: "ac_private"
                }), C(" " + v(e.$t("e8")) + " ", 1), s(w, {
                    class: "down",
                    name: "ac_down"
                })], 512), n("div", {
                    class: "app-list open",
                    ref_key: "appListDiv",
                    ref: d
                }, [(k(!0), m(b, null, G(r.value, y => (k(), m("div", {
                    class: "app-item",
                    onClick: ee => L(y.downAppURL)
                }, [n("img", {
                    class: "icon",
                    src: y.imgUrl
                }, null, 8, Y), n("div", Z, v(y.appName), 1)], 8, X))), 256))], 512)], 64)) : H("v-if", !0)])], 64)
            }
        }
    });
export {
    ae as _
};