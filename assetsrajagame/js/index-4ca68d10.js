var Te = Object.defineProperty;
var Pe = (s, e, o) => e in s ? Te(s, e, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: o
}) : s[e] = o;
var se = (s, e, o) => (Pe(s, typeof e != "symbol" ? e + "" : e, o),
o);
import {H as E, T as _e, U as K, I as x, O as y, J as P, M as z, N as J, K as t, R as I, P as c, Q as u, ao as ne, D as U, F as fe, aH as ge, r as f, C as O, az as ae, aw as N, an as S, aB as he, aC as ye, x as Le, ag as De, a0 as H, at as V, au as L, aA as W, A as we, bH as de, bI as oe, bl as Re, aX as ve, bJ as je, bK as be, bL as Be, a6 as Ne, aq as X, ay as Ve, W as Fe, bM as xe, bN as Oe, bO as Ee, bP as Ue, ax as q, ap as He, n as ke, bC as Me, p as Ge, bQ as ze, bR as We, bS as Ke, bT as qe, bU as Ye, bV as Xe, bW as Je, bX as Qe, bh as Ze, bY as et, bf as tt, bZ as st, b_ as ot, b$ as at, c0 as nt, c1 as it, c2 as lt, c3 as rt, bg as ct, c4 as ut, c5 as dt, c6 as vt, c7 as pt, c8 as mt, c9 as _t, ca as ft, bk as gt, cb as ht, cc as yt, cd as wt, ce as bt, cf as kt, cg as St, ch as $t, ci as At, cj as Ct, ck as It, cl as Tt, cm as Pt, cn as Lt, co as Dt, cp as Rt, cq as jt} from "./common.modules-6e40a8be.js";
import {_ as F, G as ie, a1 as Se, g as G, n as Q, m as $e, cP as Bt, ei as Nt, u as Vt, y as Z, ej as Ft, c as Y, a3 as xt, a4 as Ot, ek as Et, el as Ut, a6 as Ht, em as Mt, en as Gt, a$ as zt, aS as Wt, eo as Kt, ep as qt, eq as Yt, er as Xt, bx as Jt, cB as Qt, by as Zt, bA as es, N as Ae, b as ts, i as ss, es as os, aI as as, et as ns, eu as pe, ev as is, aD as Ce} from "./page-activity-ActivityDetail-dd640e64.js";
import {f as ls} from "./page-activity-FirstRecharge-9fe11c0d.js";
import {B as rs} from "./page-activity-Bonus-fb1756d3.js";
import "./page-turntable-assets-d6267459.js";
import "./native/index-c99be19a.js";
import "./en-cbb8c2f8.js";
import "./page-activity-DailySignIn-ba87f2c6.js";
window.getBuildInfo = function() {
    return {
        buildTime: "1/2/2026, 1:58:10 PM",
        branch: " commitId:ffd270053b28a1fa946dd4945687f8570dd39459"
    }
}
;
(function() {
    const e = document.createElement("link").relList;
    if (e && e.supports && e.supports("modulepreload"))
        return;
    for (const a of document.querySelectorAll('link[rel="modulepreload"]'))
        n(a);
    new MutationObserver(a => {
        for (const i of a)
            if (i.type === "childList")
                for (const v of i.addedNodes)
                    v.tagName === "LINK" && v.rel === "modulepreload" && n(v)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function o(a) {
        const i = {};
        return a.integrity && (i.integrity = a.integrity),
        a.referrerPolicy && (i.referrerPolicy = a.referrerPolicy),
        a.crossOrigin === "use-credentials" ? i.credentials = "include" : a.crossOrigin === "anonymous" ? i.credentials = "omit" : i.credentials = "same-origin",
        i
    }
    function n(a) {
        if (a.ep)
            return;
        a.ep = !0;
        const i = o(a);
        fetch(a.href, i)
    }
}
)();
const cs = {
    class: "tabbar__container"
}
  , us = ["onClick"]
  , ds = E({
    __name: "rajaTab",
    setup(s) {
        const e = _e()
          , o = K();
        async function n(i) {
            await e.push({
                name: i
            })
        }
        const a = [{
            icon: "Affiliate",
            title: "raja_affiliate",
            name: "promotion"
        }, {
            icon: "Wallet",
            title: "raja_wallet",
            name: "wallet"
        }, {
            icon: "Games",
            title: "raja_games",
            name: "home"
        }, {
            icon: "Activity",
            title: "raja_activity",
            name: "activity"
        }, {
            icon: "Profile",
            title: "raja_profile",
            name: "main"
        }];
        return (i, v) => {
            const d = x("svg-icon");
            return y(),
            P("div", cs, [(y(),
            P(z, null, J(a, (m, r) => t("div", {
                class: ne(["tabbar__container-item", {
                    active: m.name === c(o).name
                }]),
                key: m + "" + r,
                onClick: g => n(m.name)
            }, [I(d, {
                name: m.name === c(o).name ? `${m.title}_a` : `${m.title}`
            }, null, 8, ["name"]), t("span", null, u(i.$t(m.name)), 1)], 10, us)), 64))])
        }
    }
});
const vs = F(ds, [["__scopeId", "data-v-38d5ed56"], ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/TabBar/rajaTab.vue"]]);
function ps() {
    const s = ie()
      , e = () => {
        document.visibilityState === "visible" ? s.setvisibility() : s.setvisibility(0)
    }
    ;
    U( () => {
        document.addEventListener("visibilitychange", e)
    }
    ),
    fe( () => {
        document.removeEventListener("visibilitychange", e)
    }
    )
}
const ms = E({
    __name: "Customer",
    setup(s) {
        ge(A => ({
            "f6a705e1-currentFontFamily": te.value
        }));
        const e = "rajaHome"
          , o = K()
          , {getSelfCustomerServiceLink: n} = Se({
            ServerType: 2
        })
          , a = f(!1)
          , i = f({
            x: 0,
            y: 0
        })
          , v = f(0)
          , d = f(0)
          , m = f(0)
          , r = f(0)
          , g = f(0)
          , k = f(0)
          , C = f();
        let h, D, w, _;
        const l = O( () => ["electronic", "blackGoldHome"].includes(e) ? !1 : !["/wallet/Withdraw/C2cDetail", "/wallet/RechargeHistory/RechargeUpiDetail", "/wallet/Withdraw/Upi", "/wallet/Withdraw/AddUpi", "/wallet/Withdraw/c2cCancelWithdrawal/index.vue", "/wallet/otherPay?type=C2C", "/home/game", "/installApp"].includes(o.path));
        function p() {
            ee(h, D, w, _) || n()
        }
        U( () => {
            C.value = document.getElementById("customerId")
        }
        );
        function B(A) {
            a.value = !0;
            var b;
            A.touches ? b = A.touches[0] : b = A,
            i.value.x = b.clientX,
            i.value.y = b.clientY,
            v.value = C.value.offsetLeft,
            d.value = C.value.offsetTop,
            h = A.clientX,
            D = A.clientY
        }
        function R(A) {
            if (a.value) {
                var b, T = document.getElementById("customerId"), j = T.clientWidth, M = T.clientHeight, ce = document.documentElement.clientHeight, ue = document.documentElement.clientWidth;
                A.touches ? b = A.touches[0] : b = A,
                m.value = b.clientX - i.value.x,
                r.value = b.clientY - i.value.y,
                g.value = v.value + m.value,
                k.value = d.value + r.value,
                g.value <= 0 && (g.value = 0),
                k.value <= 0 && (k.value = 0),
                g.value >= ue - j && (g.value = ue - j),
                k.value >= ce - M && (k.value = ce - M),
                C.value.style.left = g.value + "px",
                C.value.style.top = k.value + "px",
                document.addEventListener("touchmove", function() {
                    A.preventDefault()
                }, !1)
            }
            A.stopPropagation(),
            A.preventDefault()
        }
        function $(A) {
            a.value = !1,
            w = A.clientX,
            _ = A.clientY
        }
        function ee(A, b, T, j) {
            return !(Math.sqrt((A - T) * (A - T) + (b - j) * (b - j)) <= 1)
        }
        const te = f("bahnschrift");
        return (A, b) => {
            const T = ae("lazy")
              , j = ae("scrollhide");
            return l.value ? N((y(),
            P("div", {
                key: 0,
                class: "customer",
                onClick: p,
                onMousedown: B,
                onTouchstart: B,
                onMousemove: R,
                onTouchmove: R,
                onMouseup: $,
                id: "customerId"
            }, [N(t("img", null, null, 512), [[T, c(G)("home", "icon_sevice")]])], 32)), [[j]]) : S("v-if", !0)
        }
    }
});
const _s = F(ms, [["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/common/Customer.vue"]])
  , fs = "/assets/png/fortune-7ead66ac.png"
  , gs = "/assets/png/logo-34e4ab3d.png";
const hs = {}
  , le = s => (he("data-v-5eb72be7"),
s = s(),
ye(),
s)
  , ys = {
    class: "start-page"
}
  , ws = le( () => t("div", {
    class: "dice"
}, null, -1))
  , bs = le( () => t("img", {
    class: "fortune",
    src: fs
}, null, -1))
  , ks = le( () => t("img", {
    class: "logo",
    src: gs
}, null, -1));
function Ss(s, e) {
    return y(),
    P("div", ys, [t("div", null, [ws, t("p", null, u(s.$t("fairAndSafe")), 1), bs, ks])])
}
const $s = F(hs, [["render", Ss], ["__scopeId", "data-v-5eb72be7"], ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/entrance/ar008/StartPage.vue"]])
  , As = {
    class: "header"
}
  , Cs = {
    class: "title"
}
  , Is = {
    class: "tip"
}
  , Ts = {
    class: "container"
}
  , Ps = {
    class: "footer"
}
  , Ls = E({
    __name: "dialog",
    setup(s) {
        const e = _e()
          , o = K()
          , n = f(!1)
          , {closeFirstSave: a} = Q()
          , {ActiveSotre: i, getFirstRechargeList: v} = $e()
          , d = Le(new Date).format("YYYY-MM-DD")
          , m = De("firstSave", null)
          , r = O( () => m.value == d)
          , g = () => {
            r.value ? (m.value = "",
            localStorage.removeItem("firstSave")) : m.value = d
        }
          , k = () => {
            n.value = !1,
            a()
        }
          , C = ["activity", "home", "main", "wallet", "promotion"];
        H( () => o.name, _ => {
            C.includes(o.name) && h()
        }
        );
        const h = () => {
            if (m.value == d)
                return a();
            v().then(_ => {
                if (!_.length) {
                    n.value = !1,
                    a();
                    return
                }
                const l = _.find(p => p.isFinshed);
                l && (i.value.isShowFirstSaveDialog = !1),
                l || (n.value = !0)
            }
            )
        }
          , D = () => {
            n.value = !1,
            a(!0),
            e.push({
                name: "FirstRecharge"
            })
        }
          , w = () => {
            n.value = !1,
            a(!0),
            e.push({
                name: "Recharge"
            })
        }
        ;
        return U( () => {
            C.includes(o.name) && h()
        }
        ),
        (_, l) => {
            const p = x("van-checkbox")
              , B = x("van-dialog");
            return y(),
            V(B, {
                show: n.value,
                "onUpdate:show": l[1] || (l[1] = R => n.value = R),
                className: "firstSaveDialog"
            }, {
                title: L( () => [t("div", As, [t("div", Cs, u(_.$t("firstDialogH")), 1), t("div", Is, u(_.$t("firstDialogTip")), 1)])]),
                footer: L( () => [t("div", Ps, [S(` <div class="active" :class="{ a: isActive}" @click="changeActive"><svg-icon name="active" />{{ $t('noTipToday') }}</div> `), t("div", {
                    class: ne(["active", {
                        a: r.value
                    }]),
                    onClick: g
                }, [I(p, {
                    modelValue: r.value,
                    "onUpdate:modelValue": l[0] || (l[0] = R => r.value = R)
                }, null, 8, ["modelValue"]), W(u(_.$t("noTipToday")), 1)], 2), t("div", {
                    class: "btn",
                    onClick: D
                }, u(_.$t("activity")), 1)])]),
                default: L( () => [t("div", Ts, [I(ls, {
                    list: c(i).FirstRechargeList,
                    onGorecharge: w
                }, null, 8, ["list"])]), t("div", {
                    class: "close",
                    onClick: k
                })]),
                _: 1
            }, 8, ["show"])
        }
    }
});
const Ds = F(Ls, [["__scopeId", "data-v-9cd12fb2"], ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Activity/FirstRecharge/dialog.vue"]])
  , Rs = s => (he("data-v-7dee72bf"),
s = s(),
ye(),
s)
  , js = {
    key: 0,
    class: "second-verification"
}
  , Bs = {
    class: "head"
}
  , Ns = {
    key: 0,
    class: "tip"
}
  , Vs = {
    key: 1,
    class: "tip"
}
  , Fs = {
    key: 2,
    class: "errorText"
}
  , xs = {
    class: "pin-wrapper"
}
  , Os = {
    class: "pin-input"
}
  , Es = {
    class: "numeric-keypad"
}
  , Us = ["onClick"]
  , Hs = Rs( () => t("div", {
    class: "key key--placeholder"
}, null, -1))
  , Ms = E({
    __name: "secondVerification",
    setup(s) {
        const {t: e} = we()
          , o = f(!0)
          , n = f(!0)
          , a = f([])
          , i = f("")
          , v = f(0)
          , d = f("")
          , m = f("")
          , r = f(0)
          , g = async w => {
            const _ = await oe.genSalt(10);
            return await oe.hash(w, _)
        }
          , k = async (w, _) => await oe.compare(w, _)
          , C = async w => {
            if (!(a.value.length >= 6) && (a.value.push(w),
            a.value.length === 6))
                if (n.value) {
                    if (v.value === 0) {
                        v.value = 1,
                        i.value = a.value.join(""),
                        a.value = [];
                        return
                    }
                    if (v.value === 1) {
                        const _ = a.value.join("");
                        _ === i.value ? (d.value = await g(_),
                        Nt("appLock", d.value).then( () => {
                            a.value = [],
                            v.value = 0,
                            i.value = "",
                            o.value = !1,
                            n.value = !1
                        }
                        )) : (m.value = e("registerTip4"),
                        a.value = [],
                        v.value = 0,
                        i.value = "")
                    }
                } else {
                    const _ = a.value.join("")
                      , l = await k(_, d.value);
                    console.log("verify", l),
                    l ? (o.value = !1,
                    a.value = []) : (a.value = [],
                    r.value += 1,
                    m.value = e("idlockTip1", [r.value]),
                    r.value >= 3 && D())
                }
        }
          , h = () => {
            a.value.pop()
        }
          , D = () => {
            localStorage.clear(),
            sessionStorage.clear(),
            de.exitApp()
        }
        ;
        return U(async () => {
            let w = await Bt(["appLock"]);
            d.value = (w == null ? void 0 : w.appLock) || "",
            n.value = !d.value,
            de.addListener("appStateChange", ({isActive: _}) => {
                _ ? (console.log("App 被唤起（从后台回来或直接启动）"),
                o.value = !0) : console.log("App 进入后台")
            }
            )
        }
        ),
        (w, _) => o.value ? (y(),
        P("div", js, [t("div", Bs, [W(u(w.$t("loginPSW")) + " ", 1), t("div", {
            class: "out",
            onClick: D
        }, u(w.$t("logout")), 1)]), n.value ? (y(),
        P("div", Ns, u(v.value === 0 ? w.$t("newPSWRest") : w.$t("newPSWconfirm")), 1)) : (y(),
        P("div", Vs, u(w.$t("registerTip2")), 1)), m.value ? (y(),
        P("div", Fs, u(m.value), 1)) : S("v-if", !0), t("div", xs, [S(" 6 位输入框 "), t("div", Os, [(y(),
        P(z, null, J(6, l => t("div", {
            key: l,
            class: ne(["pin-box", a.value.length >= l && "a"])
        }, null, 2)), 64))]), S(" 数字键盘 "), t("div", Es, [(y(),
        P(z, null, J(9, l => t("button", {
            key: l,
            class: "key",
            type: "button",
            onClick: p => C(String(l))
        }, u(l), 9, Us)), 64)), S(" 占位 "), Hs, S(" 0 "), t("button", {
            class: "key",
            type: "button",
            onClick: _[0] || (_[0] = l => C("0"))
        }, "0"), S(" 删除 "), t("button", {
            class: "key key--danger",
            type: "button",
            onClick: h
        }, "←")])])])) : S("v-if", !0)
    }
});
const Gs = F(Ms, [["__scopeId", "data-v-7dee72bf"], ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/common/secondVerification.vue"]])
  , zs = {
    class: "title"
}
  , Ws = {
    class: "container"
}
  , Ks = E({
    __name: "index",
    setup(s) {
        const {store: e} = Q()
          , {getRewards: o, list: n, query: a, onBonusPack: i} = Vt();
        return H( () => e.rewardCenter, v => {
            v && o()
        }
        ),
        (v, d) => {
            const m = x("van-dialog");
            return y(),
            V(m, {
                show: c(e).rewardCenter,
                "onUpdate:show": d[1] || (d[1] = r => c(e).rewardCenter = r),
                className: "reward-dialog",
                "show-confirm-button": !1
            }, {
                title: L( () => [t("div", zs, u(v.$t("bonusCollection")), 1)]),
                footer: L( () => [t("div", {
                    class: "close",
                    onClick: d[0] || (d[0] = r => c(e).rewardCenter = !1)
                })]),
                default: L( () => [t("div", Ws, [(y(!0),
                P(z, null, J(c(n), r => (y(),
                V(rs, {
                    key: r.activityId,
                    item: r,
                    state: c(a).receiveState,
                    time: !1,
                    onPack: c(i)
                }, null, 8, ["item", "state", "onPack"]))), 128))])]),
                _: 1
            }, 8, ["show"])
        }
    }
});
const qs = F(Ks, [["__scopeId", "data-v-35a27ba7"], ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Activity/Bonus/index.vue"]])
  , Ys = {
    class: "dialog-window"
}
  , Xs = {
    class: "dialog-wrapper"
}
  , Js = {
    class: "dialog-title"
}
  , Qs = {
    class: "dialog-content"
}
  , Zs = {
    class: "dialog-window"
}
  , eo = {
    class: "dialog-wrapper"
}
  , to = {
    class: "dialog-title"
}
  , so = {
    class: "dialog-tips"
}
  , oo = {
    class: "dialog-content"
}
  , ao = {
    class: "dialog-tips",
    style: {
        "margin-bottom": "0"
    }
}
  , no = {
    class: "dialog-window"
}
  , io = {
    class: "dialog-wrapper"
}
  , lo = {
    class: "dialog-tips",
    style: {
        "margin-top": "10px"
    }
}
  , ro = {
    class: "dialog-title",
    style: {
        "margin-top": "0"
    }
}
  , co = {
    class: "dialog-tips"
}
  , uo = {
    class: "dialog-content"
}
  , vo = {
    class: "dialog-window"
}
  , po = {
    class: "dialog-wrapper"
}
  , mo = {
    class: "dialog-tips",
    style: {
        "margin-top": "10px"
    }
}
  , _o = {
    class: "dialog-title",
    style: {
        "margin-top": "0"
    }
}
  , fo = {
    class: "dialog-tips"
}
  , go = {
    class: "dialog-content"
}
  , ho = {
    class: "dialog-window"
}
  , yo = {
    class: "dialog-wrapper"
}
  , wo = {
    class: "dialog-receive"
}
  , bo = {
    class: "dialog-title"
}
  , ko = {
    class: "dialog-tips"
}
  , So = {
    class: "dialog-content"
}
  , $o = {
    class: "dialog-18"
}
  , Ao = {
    class: "tip_txt"
}
  , Co = {
    class: "dialog-footer"
}
  , Io = {
    class: "dialog-18"
}
  , To = {
    class: "dialog-footer"
}
  , Po = E({
    __name: "AllPageDialog",
    setup(s) {
        const {ActiveSotre: e} = $e()
          , {store: o, closeInvite: n, showFirstSave: a, onReturnAwards: i, onAppDownloadAwards: v, onRegisterGift: d} = Q()
          , m = K()
          , r = f(!1)
          , g = f(!1)
          , k = localStorage.getItem("is18") || void 0
          , C = Z()
          , h = ["poppg", "POP888", "POP555", "pop", "POP678"]
          , D = f(Ft())
          , w = O( () => h.includes(C.projectName))
          , _ = l => {
            l ? (localStorage.setItem("is18", "1"),
            r.value = !1) : g.value = !0
        }
        ;
        return H( () => w.value, l => {
            l && (r.value = !(k && k === "1"))
        }
        , {
            immediate: !0
        }),
        H( () => m.path, l => {
            o.rewardCenter = !1
        }
        ),
        (l, p) => {
            const B = x("van-dialog")
              , R = ae("lazy");
            return y(),
            P(z, null, [c(a) ? (y(),
            V(Ds, {
                key: 0
            })) : S("v-if", !0), I(B, {
                show: c(e).showReceiveDialog,
                "onUpdate:show": p[1] || (p[1] = $ => c(e).showReceiveDialog = $),
                "show-confirm-button": !1,
                className: "noOverHidden"
            }, {
                default: L( () => [t("div", Ys, [t("div", Xs, [N(t("img", null, null, 512), [[R, c(G)("public", "succeed")]]), t("div", Js, u(l.$t("awardsReceived")), 1), t("div", Qs, [N(t("img", null, null, 512), [[R, c(G)("activity/DailyTask", "amountIcon")]]), t("span", null, u(c(Y)(c(e).receiveAmount)), 1)]), t("div", {
                    class: "dialog-btn",
                    onClick: p[0] || (p[0] = $ => c(e).showReceiveDialog = !1)
                }, u(l.$t("confirm")), 1)])])]),
                _: 1
            }, 8, ["show"]), I(B, {
                show: c(o).invite,
                "onUpdate:show": p[3] || (p[3] = $ => c(o).invite = $),
                "show-confirm-button": !1,
                className: "noOverHidden"
            }, {
                default: L( () => [t("div", Zs, [t("div", eo, [N(t("img", null, null, 512), [[R, c(G)("public", "succeed")]]), t("div", to, u(l.$t("inviteTips")), 1), t("p", so, u(l.$t("inviteAmount")), 1), t("div", oo, [t("span", ao, u(l.$t("commissionAmount")), 1), t("span", null, u(c(Y)(c(o).rebateAmount)), 1)]), t("div", {
                    class: "dialog-btn",
                    onClick: p[2] || (p[2] = $ => c(n)())
                }, u(l.$t("receive")), 1)])])]),
                _: 1
            }, 8, ["show"]), S("老会员回归"), I(B, {
                show: c(o).oldUser,
                "onUpdate:show": p[5] || (p[5] = $ => c(o).oldUser = $),
                "show-confirm-button": !1,
                "close-on-click-overlay": !0,
                className: "noOverHidden"
            }, {
                default: L( () => [t("div", no, [t("div", io, [N(t("img", null, null, 512), [[R, c(G)("public", "succeed")]]), t("p", lo, u(l.$t("oldPromptTip")), 1), t("div", ro, u(l.$t("oldPrompt")), 1), t("p", co, u(l.$t("oldPromptGift")), 1), t("div", uo, [t("span", null, u(c(Y)(c(o).returnAwards)), 1)]), t("div", {
                    class: "dialog-btn",
                    onClick: p[4] || (p[4] = $ => c(i)())
                }, u(l.$t("receive")), 1)])])]),
                _: 1
            }, 8, ["show"]), S("注册登陆送彩金"), I(B, {
                show: c(o).registerGift,
                "show-confirm-button": !1,
                "close-on-click-overlay": !0,
                className: "noOverHidden"
            }, {
                default: L( () => [t("div", vo, [t("div", po, [N(t("img", null, null, 512), [[R, c(G)("public", "succeed")]]), t("p", mo, u(l.$t("newRegisterTip")), 1), t("div", _o, u(l.$t("newRegisterPrompt")), 1), t("p", fo, u(l.$t("newRegisterGift", [c(ie)().getUserInfo.channelAmountofCode])), 1), t("div", go, [t("span", null, u(c(Y)(c(o).registerGiftAmount)), 1)]), t("div", {
                    class: "dialog-btn",
                    onClick: p[6] || (p[6] = $ => c(d)())
                }, u(l.$t("receive")), 1)])])]),
                _: 1
            }, 8, ["show"]), S("下载充值送彩金奖励"), I(B, {
                show: c(o).appDownload,
                "onUpdate:show": p[8] || (p[8] = $ => c(o).appDownload = $),
                "show-confirm-button": !1,
                "close-on-click-overlay": !0,
                className: "noOverHidden"
            }, {
                default: L( () => [t("div", ho, [t("div", yo, [N(t("img", null, null, 512), [[R, c(G)("public", "succeed")]]), t("p", wo, u(l.$t("downReceiveText1")), 1), t("div", bo, u(l.$t("downReceiveText2")), 1), t("p", ko, u(l.$t("downReceiveText3")), 1), t("div", So, [t("span", null, u(c(Y)(c(o).downAppRewardBonusAmount)), 1)]), t("div", {
                    class: "dialog-btn",
                    onClick: p[7] || (p[7] = $ => c(v)())
                }, u(l.$t("receive")), 1)])])]),
                _: 1
            }, 8, ["show"]), I(B, {
                show: r.value,
                "onUpdate:show": p[11] || (p[11] = $ => r.value = $),
                className: "custom18dialog noOverHidden",
                "show-confirm-button": !1,
                "close-on-click-overlay": !1
            }, {
                default: L( () => [t("div", $o, [t("div", null, [t("span", null, u(l.$t("loginTips", [c(C).projectName])), 1), t("div", Ao, u(l.$t("brazildialog1")), 1)]), t("div", Co, [t("div", {
                    class: "btn-cnf dialog-btn",
                    onClick: p[9] || (p[9] = $ => _(!0))
                }, u(l.$t("brazildialog2")), 1), t("div", {
                    class: "btn-cancel dialog-btn",
                    onClick: p[10] || (p[10] = $ => _(!1))
                }, u(l.$t("brazildialog3")), 1)])])]),
                _: 1
            }, 8, ["show"]), I(B, {
                show: g.value,
                "onUpdate:show": p[13] || (p[13] = $ => g.value = $),
                className: "custom18dialog noAge",
                "show-confirm-button": !1,
                "close-on-click-overlay": !1
            }, {
                default: L( () => [t("div", Io, [t("div", null, [t("span", null, u(l.$t("brazildialog4")), 1)]), t("div", To, [t("div", {
                    class: "btn-cancel dialog-btn no-btn",
                    onClick: p[12] || (p[12] = $ => g.value = !1)
                }, u(l.$t("confirm")), 1)])])]),
                _: 1
            }, 8, ["show"]), I(qs), D.value ? (y(),
            V(Gs, {
                key: 1
            })) : S("v-if", !0)], 64)
        }
    }
});
const Lo = F(Po, [["__scopeId", "data-v-3d4fafbb"], ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/common/AllPageDialog.vue"]])
  , Do = E({
    __name: "App",
    setup(s) {
        ge(b => ({
            "f13b4d11-currentFontFamily": p.value
        }));
        const {openAll: e} = Q()
          , o = Qt()
          , n = f(!1)
          , a = f(!1)
          , i = K()
          , v = xt()
          , d = Z()
          , {locale: m} = we()
          , r = ie()
          , g = f(!1)
          , k = O( () => i.meta.tabBar)
          , C = f(0)
          , h = f(Math.floor(Math.random() * 1e4))
          , D = O( () => i.name + h.value)
          , w = () => {
            o.on("changeKeepAliveKey", () => {
                h.value = Math.floor(Math.random() * 1e4)
            }
            )
        }
        ;
        sessionStorage.getItem("isload") ? n.value = !1 : (a.value = !0,
        sessionStorage.setItem("isload", a.value.toString()),
        n.value = !0),
        d.getHomeSetting(),
        H( () => d.getAreacode, b => {
            b && v.setNumberType(b.substring(1))
        }
        ),
        H( () => d.getDL, b => {
            m.value = b,
            r.updateLanguage(b),
            Zt(b),
            es(Ae.global.t)
        }
        ),
        setTimeout( () => {
            n.value = !1
        }
        , 2e3);
        const _ = f(!1)
          , l = Ot();
        l.$subscribe( (b, T) => {
            _.value = T.isLoading,
            l.setLoading(_.value)
        }
        );
        const p = f("bahnschrift");
        let B = Et()
          , R = d.getLanguage
          , $ = Ut(B, R);
        const ee = async b => {
            const T = [{
                title: "vi",
                fontStyle: "bahnschrift"
            }, {
                title: "else",
                fontStyle: "'Roboto', 'Inter', sans-serif"
            }]
              , j = T.findIndex(M => M.title == $);
            j >= 0 ? p.value = T[j].fontStyle : p.value = T[T.length - 1].fontStyle
        }
          , te = () => {
            o.on("keyChange", () => {
                console.log(222),
                C.value++
            }
            ),
            o.on("changeIsGame", () => {
                g.value = !g.value,
                _.value = !_.value
            }
            )
        }
          , A = () => {
            o.off("keyChange"),
            o.off("changeKeepAliveKey"),
            o.off("changeIsGame")
        }
        ;
        return v.setNumberType(d.getAreacode.substring(1)),
        ee(),
        U(async () => {
            const b = await Ht()
              , T = await Mt()
              , j = Gt();
            zt && b === 3 && !j.result && !T.isOpenBrowserConsoleDebug || Wt && b === 0 && !j.result && !T.isOpenBrowserConsoleDebug ? Kt() : qt.stop()
        }
        ),
        U( () => {
            Yt() && Xt(),
            e(),
            A(),
            te(),
            w(),
            localStorage.getItem("language") && Jt(localStorage.getItem("language"))
        }
        ),
        ps(),
        (b, T) => {
            const j = x("LoadingView");
            return y(),
            P(z, null, [I(j, {
                loading: _.value,
                type: "loading",
                isGame: g.value
            }, {
                default: L( () => [(y(),
                V(c(je), {
                    key: C.value
                }, {
                    default: L( ({Component: M}) => [(y(),
                    V(Re, {
                        max: 1
                    }, [c(i).meta.keepAlive ? (y(),
                    V(ve(M), {
                        key: D.value
                    })) : S("v-if", !0)], 1024)), c(i).meta.keepAlive ? S("v-if", !0) : (y(),
                    V(ve(M), {
                        key: 0
                    }))]),
                    _: 1
                })), S("online custom service"), I(_s), k.value ? (y(),
                V(vs, {
                    key: 0
                })) : S("v-if", !0)]),
                _: 1
            }, 8, ["loading", "isGame"]), n.value ? (y(),
            V($s, {
                key: 0
            })) : S("v-if", !0), I(Lo)], 64)
        }
    }
});
const Ro = F(Do, [["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/entrance/ar008/App.vue"]]);
const jo = {
    apiKey: "AIzaSyC6cnzV2iKuhUxcyjH2L4pvKR0Tv1iTIXg",
    authDomain: "test1-7ffe6.firebaseapp.com",
    projectId: "test1-7ffe6",
    storageBucket: "test1-7ffe6.firebasestorage.app",
    messagingSenderId: "846418415347",
    appId: "1:846418415347:web:5ab6d20e9772cb67617186",
    measurementId: "G-VM62FXQ912"
}
  , Bo = be(jo);
Be(Bo);
const No = {
    mounted(s, e) {
        if (typeof e.value[0] != "function" || typeof e.value[1] != "number")
            throw new Error("v-debounce: value must be an array that includes a function and a number");
        let o = null;
        const n = e.value[0]
          , a = e.value[1];
        s.__handleClick__ = function() {
            o && clearTimeout(o),
            o = setTimeout( () => {
                n()
            }
            , a || 500)
        }
        ,
        s.addEventListener("click", s.__handleClick__)
    },
    beforeUnmount(s) {
        s.removeEventListener("click", s.__handleClick__)
    }
}
  , Vo = {
    mounted(s, e) {
        if (typeof e.value[0] != "function" || typeof e.value[1] != "number")
            throw new Error("v-throttle: value must be an array that includes a function and a number");
        let o = null;
        const n = e.value[0]
          , a = e.value[1];
        s.__handleClick__ = function() {
            o && clearTimeout(o),
            s.disabled || (s.disabled = !0,
            n(),
            o = setTimeout( () => {
                s.disabled = !1
            }
            , a || 500))
        }
        ,
        s.addEventListener("click", s.__handleClick__)
    },
    beforeUnmount(s) {
        s.removeEventListener("click", s.__handleClick__)
    }
}
  , Fo = {
    mounted(s, e) {
        s.addEventListener("input", o => {
            const a = s.value.replace(/\D+/g, "");
            s.value = a,
            e.value = a
        }
        )
    }
}
  , xo = s => ({
    beforeMount: (e, o) => {
        e.classList.add("ar-lazyload");
        const {value: n} = o;
        e.dataset.origin = n,
        s.observe(e)
    }
    ,
    updated(e, o) {
        e.dataset.origin = o.value,
        s.observe(e)
    },
    unmounted(e, o) {
        s.unobserve(e)
    },
    mounted(e, o) {
        s.observe(e)
    }
})
  , Oo = {
    mounted(s, e) {
        let o = 0;
        const n = e.value && e.value.wait ? e.value.wait : 3e3
          , a = i => {
            const v = Date.now();
            v - o >= n && (o = v,
            e.value && e.value.handler && e.value.handler(i))
        }
        ;
        s.addEventListener("click", a),
        s._throttleClickCleanup = () => {
            s.removeEventListener("click", a)
        }
    },
    unmounted(s) {
        s._throttleClickCleanup && s._throttleClickCleanup(),
        delete s._throttleClickCleanup
    }
}
  , Eo = {
    mounted(s, e) {
        const {value: o} = e;
        let n = Ne("permission", null);
        n.value === null || !o || (n && (n = JSON.parse(n.value)),
        n && n[o] === !1 && (s.style.display = "none"))
    }
};
class Uo {
    constructor(e) {
        se(this, "timer");
        se(this, "el");
        this.el || (this.el = e,
        this.el.style.transition = "all .3s",
        this.setTransformStyle("none"))
    }
    foldUp() {
        if (this.el) {
            const e = window.innerWidth
              , o = window.innerHeight
              , n = this.el.getBoundingClientRect()
              , a = n.top < 0 ? 0 : n.top
              , i = n.left < 0 ? 0 : n.left
              , v = e - n.right < 0 ? 0 : e - n.right
              , d = o - n.bottom < 0 ? 0 : o - n.bottom
              , m = Math.min(a, i, v, d);
            if (m === a) {
                const r = n.height * .8 + a;
                this.setTransformStyle(`translate(0, -${r}px)`)
            } else if (m === i) {
                const r = -1 * n.width * .8 - i;
                this.setTransformStyle(`translate(${r}px, 0)`)
            } else if (m === v) {
                const r = n.width * .8 + v;
                this.setTransformStyle(`translate(${r}px, 0)`)
            } else if (m === d) {
                const r = n.height * .8 + d;
                this.setTransformStyle(`translate(0, ${r}px)`)
            }
        }
    }
    expand() {
        this.el && this.setTransformStyle("none")
    }
    setTransformStyle(e) {
        if (this.el) {
            const o = Ho(this.el).transform ?? "none";
            o == "none" && e != o ? this.el.style.transform = e : e == "none" && e != o && (this.el.style.transform = e)
        }
    }
}
function Ho(s) {
    return window.getComputedStyle ? window.getComputedStyle(s, null) : document.defaultView && document.defaultView.getComputedStyle ? document.defaultView.getComputedStyle(s, null) : s.style
}
document.addEventListener("touchmove", () => {
    var s;
    (s = window.hiddenAn) == null || s.map(e => {
        var o;
        (o = e.AnimationScroll) == null || o.foldUp(),
        e.AnimationScroll && (clearTimeout(e.AnimationScroll.timer),
        e.AnimationScroll.timer = setTimeout( () => {
            var n;
            e && e.AnimationScroll && (clearTimeout(e.AnimationScroll.timer),
            (n = e.AnimationScroll) == null || n.expand())
        }
        , 1500))
    }
    )
}
);
const Mo = {
    mounted(s, e) {
        s.AnimationScroll = new Uo(s),
        window.hiddenAn && Array.isArray(window.hiddenAn) ? window.hiddenAn.push(s) : window.hiddenAn = [s]
    },
    unmounted(s) {
        s.AnimationScroll && (Array.isArray(window.hiddenAn) && (window.hiddenAn = window.hiddenAn.filter(e => e != s)),
        s.AnimationScroll = void 0)
    }
}
  , me = {
    debounce: No,
    throttle: Vo,
    onlyNum: Fo,
    throttleClick: Oo,
    haspermission: Eo,
    scrollhide: Mo
}
  , Go = {
    install: function(s) {
        Object.keys(me).forEach(o => {
            s.directive(o, me[o])
        }
        );
        const e = new IntersectionObserver(o => {
            o.forEach(n => {
                if (n.isIntersecting) {
                    const a = n.target
                      , i = ts("images", "avatar")
                      , v = a.dataset.origin;
                    a.src = v || i,
                    a.onerror = () => {
                        e.unobserve(a);
                        let d = a.dataset.img || i;
                        if (!d || d != null && d.includes("undefined")) {
                            a.onerror = null;
                            return
                        }
                        v !== d && (a.src = d,
                        a.style.objectFit = "contain"),
                        a.onerror = null
                    }
                    ,
                    a.classList.remove("ar-lazyload"),
                    e.unobserve(a)
                }
            }
            )
        }
        ,{
            rootMargin: "0px 0px -50px 0px"
        });
        s.directive("lazy", xo(e))
    }
}
  , zo = {
    class: "navbar-fixed"
}
  , Wo = {
    class: "navbar__content"
}
  , Ko = {
    class: "navbar__content-center"
}
  , qo = {
    class: "navbar__content-title"
}
  , Yo = E({
    __name: "NavBar",
    props: {
        title: {
            type: String,
            default: ""
        },
        placeholder: {
            type: Boolean,
            default: !0
        },
        leftArrow: {
            type: Boolean,
            default: !1
        },
        backgroundColor: {
            type: String,
            default: "#f7f8ff"
        },
        classN: {
            type: String,
            default: ""
        },
        headLogo: {
            type: Boolean,
            default: !1
        },
        headerUrl: {
            type: String,
            default: ""
        }
    },
    emits: ["click-left", "click-right"],
    setup(s, {emit: e}) {
        const o = f()
          , n = Z()
          , a = O( () => n.getHeadLogo)
          , i = () => {
            e("click-left")
        }
          , v = () => {
            e("click-right")
        }
        ;
        return U( () => {}
        ),
        (d, m) => {
            const r = x("van-icon");
            return y(),
            P("div", {
                class: "navbar",
                ref_key: "navbar",
                ref: o
            }, [t("div", zo, [t("div", Wo, [t("div", {
                class: "navbar__content-left",
                onClick: i
            }, [X(d.$slots, "left", {}, () => [s.leftArrow ? (y(),
            V(r, {
                key: 0,
                name: "arrow-left"
            })) : S("v-if", !0)], !0)]), t("div", Ko, [s.headLogo ? (y(),
            P("div", {
                key: 0,
                class: "headLogo",
                style: Ve({
                    backgroundImage: "url(" + (s.headerUrl || a.value) + ")"
                })
            }, null, 4)) : S("v-if", !0), X(d.$slots, "center", {}, () => [t("div", qo, u(s.title), 1)], !0)]), t("div", {
                class: "navbar__content-right",
                onClick: v
            }, [X(d.$slots, "right", {}, void 0, !0)])])])], 512)
        }
    }
});
const Xo = F(Yo, [["__scopeId", "data-v-12a80a3e"], ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/common/NavBar.vue"]])
  , Jo = () => {
    const s = Z()
      , e = O( () => s.getFirebaseConfig)
      , o = f(!1)
      , n = f(!1)
      , a = f(!1)
      , i = f(null)
      , v = async () => {
        var r;
        if (!(o.value || !((r = e.value) != null && r.projectId)))
            try {
                const g = {
                    apiKey: e.value.apiKey,
                    authDomain: e.value.authDomain,
                    projectId: e.value.projectId,
                    storageBucket: e.value.storageBucket,
                    messagingSenderId: e.value.messagingSenderId,
                    appId: e.value.appId,
                    measurementId: e.value.measurementId
                }
                  , k = be(g);
                i.value = xe(k),
                o.value = !0,
                console.log("[Firebase] init success"),
                d(),
                m()
            } catch {}
    }
      , d = async () => {
        if (!o.value || !i.value)
            return console.warn("Firebase not init"),
            null;
        try {
            if (n.value = !0,
            await Notification.requestPermission() !== "granted")
                return console.warn("not permission"),
                null;
            const g = await Oe(i.value, {
                vapidKey: e.value.keyPair
            });
            return console.log("[Firebase] get Token :", g),
            localStorage.setItem("fireBaseToken", g),
            a.value = !0,
            g
        } catch (r) {
            return console.error("[Firebase]  Token error:", r),
            null
        } finally {
            n.value = !1
        }
    }
      , m = () => {
        if (!i.value) {
            console.warn("Firebase not init");
            return
        }
        console.log("[Firebase] message", i.value),
        Ee(i.value, r => {
            console.log("[Firebase] message:", r);
            const {title: g, body: k, image: C} = r.notification || {};
            navigator.serviceWorker && navigator.serviceWorker.controller && navigator.serviceWorker.controller.postMessage({
                type: "SHOW_NOTIFICATION",
                payload: {
                    title: g,
                    body: k,
                    image: C
                }
            }),
            g && k && (Ue({
                type: "primary",
                message: `${g}：
${k}`,
                className: "firebase-notify-with-img",
                duration: 3e3
            }),
            document.documentElement.style.setProperty("--notify-icon", `url(${C})`))
        }
        )
    }
    ;
    return H(e, async r => {
        console.log("[Firebase] config init start..", r),
        r != null && r.projectId && (await Fe(),
        await v())
    }
    , {
        immediate: !0
    }),
    {
        requestPermissionAndToken: d,
        listenForeground: m,
        isLoading: n,
        isReady: a
    }
}
  , Qo = {
    class: "ar-loading-view"
}
  , Zo = {
    class: "loading-wrapper"
}
  , ea = {
    class: "com__box"
}
  , ta = He('<div class="loading" data-v-647954c7><div class="shape shape-1" data-v-647954c7></div><div class="shape shape-2" data-v-647954c7></div><div class="shape shape-3" data-v-647954c7></div><div class="shape shape-4" data-v-647954c7></div></div>', 1)
  , sa = {
    class: "skeleton-wrapper"
}
  , oa = {
    class: "iosDialog"
}
  , aa = {
    class: "title"
}
  , na = {
    class: "websit_info"
}
  , ia = ["src"]
  , la = {
    class: "link"
}
  , ra = {
    class: "text"
}
  , ca = {
    class: "text"
}
  , ua = {
    class: "text"
}
  , da = ["src"]
  , va = E({
    __name: "LoadingView",
    props: {
        loading: {
            type: Boolean,
            required: !0
        },
        type: {
            type: String,
            required: !0
        },
        isGame: {
            type: Boolean,
            required: !0
        }
    },
    setup(s) {
        const e = s
          , o = f();
        let n = null;
        const {homeState: a, downloadIcon: i} = ss()
          , v = K()
          , {getSelfCustomerServiceLink: d} = Se({
            ServerType: 2
        })
          , m = window.location.href
          , r = O( () => location.origin || "")
          , g = O( () => v.name === "game")
          , k = f(!1)
          , C = os( () => ke( () => import("./lottie_light-4b5757b7.js").then(h => h.l), ["assets/js/lottie_light-4b5757b7.js", "assets/js/common.modules-6e40a8be.js", "assets/css/common-05d2aa17.css"]));
        return U(async () => {
            if (m.includes("?")) {
                const h = new URLSearchParams(m.split("?")[1]);
                h.size && h.get("goTo") === "worktraking" && d("worktraking")
            }
            "serviceWorker"in navigator && navigator.serviceWorker.register("/firebase-messaging-sw.js").then( () => {
                const {listenForeground: h} = Jo();
                h()
            }
            )
        }
        ),
        H( () => e.loading, async () => {
            e.type === "loading" && !e.isGame && (!n && !k.value && (k.value = !0,
            n = (await C()).loadAnimation({
                container: o.value,
                renderer: "svg",
                loop: !0,
                autoplay: !0,
                path: "/data.json"
            }),
            k.value = !1),
            e.loading ? n && n.play() : n && n.stop())
        }
        ),
        fe( () => {
            n && n.destroy(),
            n = null
        }
        ),
        (h, D) => {
            const w = x("VanSkeleton")
              , _ = x("svg-icon")
              , l = x("van-popup");
            return y(),
            P(z, null, [N(t("div", Qo, [X(h.$slots, "template", {}, () => [N(t("div", Zo, [S(" <VanLoading /> "), N(t("div", {
                ref_key: "element",
                ref: o,
                class: "loading-animat"
            }, null, 512), [[q, !h.isGame]]), N(t("div", ea, [S(" loading "), ta, S(" 说明：组件名 ")], 512), [[q, h.isGame]]), S(' <div class="animation"></div> ')], 512), [[q, h.type === "loading"]]), N(t("div", sa, [I(w, {
                row: 10
            }), I(w, {
                title: "",
                avatar: "",
                row: 5
            }), I(w, {
                title: "",
                row: 5
            })], 512), [[q, h.type === "skeleton"]])], !0)], 512), [[q, h.loading && !g.value]]), X(h.$slots, "default", {}, void 0, !0), I(l, {
                show: c(a).iosDialog,
                "onUpdate:show": D[0] || (D[0] = p => c(a).iosDialog = p),
                round: "",
                closeable: "",
                position: "bottom",
                style: {
                    height: "40%"
                }
            }, {
                default: L( () => [t("div", oa, [t("div", aa, u(h.$t("pwaInstall")), 1), t("div", na, [t("img", {
                    class: "icon",
                    src: c(i)
                }, null, 8, ia), t("div", la, [t("div", null, u(r.value.split("://")[1]), 1), t("div", null, u(r.value), 1)])]), t("div", ra, [W("1. " + u(h.$t("pwaText1")) + " ", 1), I(_, {
                    name: "share"
                })]), t("div", ca, [W("2. " + u(h.$t("pwaText2")) + " ", 1), t("span", null, [W(u(h.$t("pwaText3")) + " ", 1), I(_, {
                    name: "add_icon"
                })])]), t("div", ua, [W("3. " + u(h.$t("pwaText4")) + " ", 1), t("img", {
                    class: "icon",
                    src: c(i)
                }, null, 8, da)])])]),
                _: 1
            }, 8, ["show"])], 64)
        }
    }
});
const pa = F(va, [["__scopeId", "data-v-647954c7"], ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/common/LoadingView.vue"]]);
const ma = ["xlink:href"]
  , _a = {
    __name: "svgIcons",
    props: {
        name: {
            type: String,
            required: !0
        },
        color: {
            type: String,
            default: ""
        }
    },
    setup(s) {
        const e = s
          , o = O( () => `#icon-${e.name}`)
          , n = O( () => e.name ? `svg-icon icon-${e.name}` : "svg-icon");
        return (a, i) => (y(),
        P("svg", Me({
            class: n.value
        }, a.$attrs, {
            style: {
                color: s.color
            }
        }), [t("use", {
            "xlink:href": o.value
        }, null, 8, ma)], 16))
    }
}
  , fa = F(_a, [["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/common/svgIcons.vue"]])
  , ga = {
    class: "ar-searchbar__selector"
}
  , ha = {
    class: "ar-searchbar__selector-default"
}
  , ya = E({
    __name: "ArSelect",
    props: {
        selectName: {
            type: String,
            default: ""
        }
    },
    emits: ["click-select"],
    setup(s, {emit: e}) {
        const o = () => {
            e("click-select")
        }
        ;
        return (n, a) => {
            const i = x("van-icon");
            return y(),
            P("div", ga, [t("div", {
                onClick: o
            }, [t("span", ha, u(c(as)(s.selectName)), 1), I(i, {
                name: "arrow-down"
            })])])
        }
    }
});
const wa = F(ya, [["__scopeId", "data-v-fa757a88"], ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/common/ArSelect.vue"]]);
Ge({
    duration: 3500,
    zIndex: 4e3
});
ns();
const ba = s => {
    s.component("NavBar", Xo),
    s.component("LoadingView", pa),
    s.component("ArSelect", wa),
    s.component("svg-icon", fa),
    s.use(ze).use(We).use(Ke).use(qe).use(Ye).use(Xe).use(Je).use(Qe).use(Ze).use(et).use(tt).use(st).use(ot).use(at).use(nt).use(it).use(lt).use(rt).use(ct).use(ut).use(dt).use(vt).use(pt).use(mt).use(_t).use(ft).use(gt).use(ht).use(yt).use(wt).use(bt).use(kt).use(St).use($t).use(At).use(Ct).use(It).use(Ae).use(Go).use(Tt).use(Pt).use(Lt);
    let e = s.config.globalProperties
      , o = {};
    o.TopHeight = 38,
    Object.keys(pe.refiter).forEach(n => {
        o[n] = pe.refiter[n]
    }
    ),
    e.$u = o
}
;
({}).VITE_POINT && is[{}.VITE_POINT]();
Ce.addRoute({
    path: "/",
    name: "home",
    component: () => ke( () => import("./page-home-other-2f7421a4.js").then(s => s.r), ["assets/js/page-home-other-2f7421a4.js", "assets/js/common.modules-6e40a8be.js", "assets/css/common-05d2aa17.css", "assets/js/page-activity-ActivityDetail-dd640e64.js", "assets/js/page-turntable-assets-d6267459.js", "assets/js/native/index-c99be19a.js", "assets/js/en-cbb8c2f8.js", "assets/css/page-activity-ActivityDetail-a597c4a3.css", "assets/css/page-home-other-69554268.css"]),
    meta: {
        title: "home",
        tabBar: !0,
        keepAlive: !1
    }
});
const re = Dt(Ro)
  , Ie = Rt();
ba(re);
Ie.use(jt);
re.use(Ce).use(Ie);
re.mount("#app");
