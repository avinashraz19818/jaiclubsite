import {H, T as J, r as R, D as se, I as re, J as o, R as T, K as e, Q as r, an as f, P as t, O as s, A as oe, a0 as he, az as x, aq as V, ao as z, aw as D, au as A, M as L, N as G, at as X, a$ as be, b0 as Ie, b1 as Se, C as j, aF as pe, aG as _e, aS as fe, aB as Q, aC as Z, ay as ce, a7 as Te, B as Le, Y as ke, aW as je, aA as Ge, aH as Ae, ax as Re} from "./common.modules-6e40a8be.js";
import {G as ne, A as we, b2 as Be, _ as P, g as De, i as O, a1 as $e, b3 as ve, aI as de, y as Y, aL as ue, c as te, b4 as ye, b as K, b5 as Pe, aD as He, n as me, b6 as Me, b7 as Ne, b8 as Ce, b9 as Ue} from "./page-activity-ActivityDetail-dd640e64.js";
const ze = {
    class: "noticeBar__container"
}
  , xe = {
    class: "noticeBar__container-body"
}
  , Oe = {
    key: 0,
    class: "noticeBar__container-body-text"
}
  , We = H({
    __name: "index",
    props: {
        color: {
            type: String,
            required: !1,
            default: "red"
        }
    },
    setup(u) {
        const g = J()
          , C = ne()
          , a = R(null)
          , p = R(C.messageList)
          , h = async () => {
            const d = await we(Be({
                pageNo: 1,
                pageSize: 5
            }));
            if (d) {
                if (C.setMessage(d.data.list),
                p.value = d.data.list,
                !p.value.length)
                    return;
                a.value && clearInterval(a.value),
                a.value = setInterval( () => {
                    p.value.push(p.value.shift())
                }
                , 7e3)
            }
        }
        ;
        return se( () => {
            p.value || setTimeout( () => {
                h()
            }
            , 1e3)
        }
        ),
        (d, v) => {
            var m;
            const l = re("svg-icon");
            return s(),
            o("div", ze, [T(l, {
                name: "noticeBarSpeaker"
            }), e("div", xe, [p.value && p.value[0] && p.value[0].siteMessage ? (s(),
            o("div", Oe, r((m = p.value[0]) == null ? void 0 : m.siteMessage), 1)) : f("v-if", !0)]), e("button", {
                onClick: v[0] || (v[0] = _ => t(g).push({
                    name: "Notification"
                })),
                class: "hotIcon"
            }, r(d.$t("more")), 1)])
        }
    }
})
  , Ee = P(We, [["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Home/NoticeBar/index.vue"]])
  , Fe = {
    class: "dialog__container",
    role: "dialog",
    tabindex: "0"
}
  , Je = {
    class: "dialog__container-img"
}
  , qe = {
    alt: ""
}
  , Ke = {
    class: "dialog__container-title"
}
  , Ve = {
    class: "dialog__container-content"
}
  , Xe = {
    class: "dialog__container-footer"
}
  , Ye = H({
    __name: "HomeDialog",
    props: {
        show: {
            type: Boolean,
            default: !1
        },
        title: {
            type: String,
            default: ""
        },
        confirmText: {
            type: String,
            default: "comfirm"
        },
        showCancelBtn: {
            type: Boolean,
            default: !0
        },
        cancelText: {
            type: String,
            default: "cancel"
        },
        clickOutSide: {
            type: Boolean,
            default: !1
        },
        pathname: {
            type: String,
            default: "public"
        },
        picname: {
            type: String,
            default: "superjackpotHome"
        }
    },
    emits: ["update:show", "confirm"],
    setup(u, {emit: g}) {
        const C = u
          , {t: a} = oe();
        he( () => C.show, d => {
            d ? window.addEventListener("touchmove", h, {
                passive: !1
            }) : window.removeEventListener("touchmove", h)
        }
        );
        function p(d) {
            C.clickOutSide && g("update:show", !1)
        }
        const h = d => {
            C.show && d.preventDefault()
        }
        ;
        return (d, v) => {
            const l = x("lazy");
            return s(),
            o("div", {
                class: z(["dialog", {
                    active: u.show,
                    inactive: !u.show
                }])
            }, [e("div", Fe, [e("div", Je, [V(d.$slots, "header", {}, () => [D(e("img", qe, null, 512), [[l, t(De)(u.pathname, u.picname)]])], !0)]), e("div", Ke, [V(d.$slots, "title", {}, () => [e("h1", null, r(t(a)(u.title)), 1)], !0)]), e("div", Ve, [V(d.$slots, "content", {}, void 0, !0)]), e("div", Xe, [V(d.$slots, "footer", {}, () => [u.showCancelBtn ? (s(),
            o("button", {
                key: 0,
                onClick: v[0] || (v[0] = () => {
                    g("update:show", !1)
                }
                )
            }, r(d.$t(u.cancelText)), 1)) : f("v-if", !0), e("button", {
                onClick: v[1] || (v[1] = () => {
                    g("confirm")
                }
                )
            }, r(d.$t(u.confirmText)), 1)], !0)])]), e("div", {
                class: "dialog__outside",
                onClick: p
            })], 2)
        }
    }
});
const Qe = P(Ye, [["__scopeId", "data-v-c0caae78"], ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/common/HomeDialog.vue"]])
  , Ze = {
    class: "swiper_box"
}
  , et = ["onClick"]
  , tt = {
    key: 0,
    class: "swiper-button"
}
  , st = H({
    __name: "index",
    props: {
        isShowButton: {
            type: Boolean,
            default: !1
        }
    },
    setup(u) {
        const g = J()
          , {getBannerApi: C, getBanner: a, openThirdGame: p} = O()
          , {getSelfCustomerServiceLink: h} = $e({
            ServerType: 2
        })
          , d = R(0)
          , v = [Se]
          , l = k => {
            k.activeIndex >= a.value.length ? d.value = k.activeIndex - a.value.length : d.value = k.activeIndex
        }
          , m = {
            0: "slot",
            1: "video",
            2: "sport",
            3: "lottery",
            4: "chess"
        }
          , _ = k => {
            if (k.jumpLinkType == 1) {
                if (!k.gameCode) {
                    if ([0, 4].includes(k.categoryType) && k.vendorCode) {
                        g.push({
                            name: "AllOnlineGames",
                            query: {
                                game: k.categoryType == 0 ? "slot" : "chess",
                                vendorCode: k.vendorCode || ""
                            }
                        });
                        return
                    }
                    if ([1, 2].includes(k.categoryType) && k.vendorCode)
                        return p(k);
                    const b = m[k.categoryType] || "";
                    g.push({
                        name: "AllGames",
                        query: {
                            type: b
                        }
                    });
                    return
                }
                p(k);
                return
            } else if (k.jumpLinkType == 2) {
                h();
                return
            }
            const B = k.url;
            B && (window.location.href = B)
        }
        ;
        return se(async () => {
            await C()
        }
        ),
        (k, B) => {
            const b = x("lazy");
            return s(),
            o("div", Ze, [T(t(Ie), {
                class: "my-swipe",
                "slides-per-view": 1,
                "space-between": 20,
                onSlideChange: l,
                autoplay: {
                    delay: 5e3,
                    disableOnInteraction: !1
                },
                modules: v,
                loop: !0
            }, {
                default: A( () => [(s(!0),
                o(L, null, G(t(a), (c, w) => (s(),
                X(t(be), {
                    key: w
                }, {
                    default: A( () => [D(e("img", {
                        onClick: S => _(c)
                    }, null, 8, et), [[b, c.bannerUrl]])]),
                    _: 2
                }, 1024))), 128))]),
                _: 1
            }), t(a).length > 1 && u.isShowButton ? (s(),
            o("div", tt, [(s(!0),
            o(L, null, G(t(a).length, c => (s(),
            o("span", {
                key: c,
                class: z({
                    active: d.value === c - 1
                })
            }, null, 2))), 128))])) : f("v-if", !0)])
        }
    }
});
const ot = P(st, [["__scopeId", "data-v-3ad7aed7"], ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Home/Swiper/index.vue"]])
  , nt = {
    class: "lobbyItem"
}
  , at = {
    class: "h"
}
  , lt = {
    class: "b"
}
  , it = ["onClick"]
  , rt = H({
    __name: "lobbyItem",
    props: {
        listData: {
            type: Array,
            required: !0
        },
        isMore: {
            type: Boolean,
            required: !1,
            default: !0
        },
        isLeft: {
            type: Boolean,
            required: !1,
            default: !0
        },
        gameType: {
            type: String,
            required: !1,
            default: ""
        }
    },
    emits: ["item-click", "more-click"],
    setup(u, {emit: g}) {
        const C = u
          , a = R(0)
          , p = R()
          , h = l => {
            a.value = l
        }
          , d = j( () => ve(C.listData || [], 3));
        function v(l) {
            g("item-click", l)
        }
        return R(null),
        R([]),
        (l, m) => {
            const _ = x("lazy");
            return s(),
            o("div", nt, [e("div", at, [V(l.$slots, "head", {}, void 0, !0)]), T(t(_e), {
                class: "my-swipe",
                ref_key: "swipeRef",
                ref: p,
                autoplay: !1,
                onChange: h,
                "lazy-render": !1,
                "show-indicators": !1
            }, {
                default: A( () => [(s(!0),
                o(L, null, G(d.value, (k, B) => (s(),
                X(t(pe), {
                    key: B
                }, {
                    default: A( () => [e("div", lt, [(s(!0),
                    o(L, null, G(k, (b, c) => (s(),
                    o("div", {
                        key: c
                    }, [D(e("img", {
                        onClick: w => v(b)
                    }, null, 8, it), [[_, b.img]]), e("p", null, r(l.gameType || b.vendorCode), 1), e("div", null, r(t(de)(b.gameNameEn || b.slotsName)), 1)]))), 128))])]),
                    _: 2
                }, 1024))), 128))]),
                _: 1
            }, 512), V(l.$slots, "default", {}, void 0, !0)])
        }
    }
});
const F = P(rt, [["__scopeId", "data-v-317dee8b"], ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Home/rajaHome/lobbyItem.vue"]])
  , W = u => (Q("data-v-0760ed1c"),
u = u(),
Z(),
u)
  , ct = {
    class: "lobby"
}
  , dt = {
    class: "lottery"
}
  , ut = {
    class: "h"
}
  , pt = W( () => e("div", {
    class: "left-title"
}, null, -1))
  , _t = ["onClick"]
  , vt = W( () => e("p", null, "lottery", -1))
  , mt = W( () => e("div", {
    class: "left-title pop"
}, null, -1))
  , gt = W( () => e("div", {
    class: "left-title miniGame"
}, null, -1))
  , yt = W( () => e("div", {
    class: "left-title slot"
}, null, -1))
  , ht = W( () => e("div", {
    class: "left-title sport"
}, null, -1))
  , ft = W( () => e("div", {
    class: "left-title live"
}, null, -1))
  , kt = W( () => e("div", {
    class: "left-title chess"
}, null, -1))
  , wt = W( () => e("div", {
    class: "left-title fishing"
}, null, -1))
  , $t = H({
    __name: "lobby",
    emits: ["change-type"],
    setup(u, {emit: g}) {
        const C = fe("useHomeHook")
          , {homeState: a, isAlowGame: p, isSassLotteryGame: h, onItemClick: d, openThirdGame: v, gol2: l} = C
          , m = J()
          , _ = Y()
          , k = [{
            value: 1,
            path: "WinGo"
        }, {
            value: 3,
            path: "5D"
        }, {
            value: 2,
            path: "K3"
        }, {
            value: 4,
            path: "WinTrx"
        }, {
            value: 5,
            path: "XoSo"
        }, {
            value: 6,
            path: "XoSo"
        }, {
            value: 7,
            path: "Binguo"
        }, {
            value: 8,
            path: "4D"
        }]
          , B = j( () => {
            var n;
            const y = ((n = a.allGameList) == null ? void 0 : n.lottery) || [];
            return ve(y || [], 3)
        }
        )
          , b = j( () => {
            var y;
            return ((y = a.allGameList) == null ? void 0 : y.flash) || []
        }
        )
          , c = j( () => {
            var y, n, le;
            return ((le = (n = (y = a.allGameList) == null ? void 0 : y.popular) == null ? void 0 : n.platformList) == null ? void 0 : le.map(q => (q.img = q.imgUrl,
            q))) || []
        }
        )
          , w = j( () => {
            var y;
            return ((y = a.allGameList) == null ? void 0 : y.slot.map(n => (n.img = n.vendorImg,
            n))) || []
        }
        )
          , S = j( () => {
            var y;
            return ((y = a.allGameList) == null ? void 0 : y.chess.map(n => (n.img = n.vendorImg,
            n))) || []
        }
        )
          , N = j( () => {
            var y;
            return ((y = a.allGameList) == null ? void 0 : y.fish) || []
        }
        );
        j( () => {
            var y;
            return ((y = a.allGameList) == null ? void 0 : y.awardrecordlist.map(n => (n.img = n.imgUrl,
            n))) || []
        }
        );
        const I = j( () => {
            var y;
            return ((y = a.allGameList) == null ? void 0 : y.video.map(n => (n.img = n.vendorImg,
            n))) || []
        }
        )
          , i = j( () => {
            var y;
            return ((y = a.allGameList) == null ? void 0 : y.sport.map(n => (n.img = n.vendorImg,
            n))) || []
        }
        )
          , M = y => {
            if (h(y))
                return v({
                    ...y,
                    vendorCode: "ARLottery"
                });
            m.push({
                name: "AllLotteryGames-" + k[k.findIndex(n => n.value === y.id)].path,
                query: {
                    id: y.id
                }
            })
        }
          , U = y => {
            g("change-type", y)
        }
          , ee = (y, n) => {
            sessionStorage.setItem("slotGamesList", JSON.stringify(a.allGameList[n])),
            sessionStorage.setItem("gameType", JSON.stringify(n)),
            sessionStorage.setItem("clickedItem", JSON.stringify(y)),
            m.push({
                name: "AllOnlineGames"
            })
        }
        ;
        function ae() {
            _.getBigTurntableLink && window.open(_.getBigTurntableLink)
        }
        return (y, n) => {
            var q;
            const le = x("lazy");
            return s(),
            o("div", ct, [e("div", dt, [e("div", ut, [pt, e("div", {
                class: "right-more",
                onClick: n[0] || (n[0] = $ => t(l)("lottery"))
            }, r((q = t(a).allGameList) == null ? void 0 : q.lottery.length) + " Games", 1)]), T(t(_e), {
                class: "my-swipe",
                ref: "swipeRef",
                autoplay: 3e3,
                "lazy-render": !1,
                "show-indicators": !1
            }, {
                default: A( () => [(s(!0),
                o(L, null, G(B.value, ($, E) => (s(),
                X(t(pe), {
                    key: E,
                    class: "lotty-swipe"
                }, {
                    default: A( () => [(s(!0),
                    o(L, null, G($, ie => (s(),
                    o("div", {
                        class: "lotteryList",
                        key: ie.categoryCode
                    }, [D(e("img", {
                        onClick: Io => t(p)(ie, M)
                    }, null, 8, _t), [[le, ie.categoryImg]]), vt, e("div", null, r(ie.categoryCode), 1)]))), 128))]),
                    _: 2
                }, 1024))), 128))]),
                _: 1
            }, 512)]), T(F, {
                class: "lottery",
                listData: c.value,
                onItemClick: t(d)
            }, {
                head: A( () => {
                    var $;
                    return [mt, e("div", {
                        class: "right-more",
                        onClick: n[1] || (n[1] = E => t(l)("popular"))
                    }, r(($ = c.value) == null ? void 0 : $.length) + " Games", 1)]
                }
                ),
                _: 1
            }, 8, ["listData", "onItemClick"]), T(F, {
                class: "lottery",
                gameType: "Mini Games",
                listData: b.value,
                onMoreClick: n[3] || (n[3] = $ => U("Flash")),
                onItemClick: t(d)
            }, {
                head: A( () => {
                    var $;
                    return [gt, e("div", {
                        class: "right-more",
                        onClick: n[2] || (n[2] = E => t(l)("falsh"))
                    }, r(($ = b.value) == null ? void 0 : $.length) + " Games", 1)]
                }
                ),
                _: 1
            }, 8, ["listData", "onItemClick"]), T(F, {
                class: "lottery",
                gameType: "Slots",
                listData: w.value,
                onMoreClick: n[5] || (n[5] = $ => U("Slot")),
                onItemClick: n[6] || (n[6] = $ => ee($, "slot"))
            }, {
                head: A( () => {
                    var $;
                    return [yt, e("div", {
                        class: "right-more",
                        onClick: n[4] || (n[4] = E => t(l)("slot"))
                    }, r(($ = w.value) == null ? void 0 : $.length) + " Games", 1)]
                }
                ),
                _: 1
            }, 8, ["listData"]), t(_).getBigTurntableLink ? (s(),
            o("div", {
                key: 0,
                class: "videoBanner",
                onClick: ae,
                ref: "turntableId"
            }, null, 512)) : f("v-if", !0), T(F, {
                class: "lottery",
                gameType: "Sports",
                listData: i.value,
                onMoreClick: n[8] || (n[8] = $ => U("Sport")),
                onItemClick: t(d)
            }, {
                head: A( () => {
                    var $;
                    return [ht, e("div", {
                        class: "right-more",
                        onClick: n[7] || (n[7] = E => t(l)("sport"))
                    }, r(($ = i.value) == null ? void 0 : $.length) + " Games", 1)]
                }
                ),
                _: 1
            }, 8, ["listData", "onItemClick"]), T(F, {
                class: "lottery",
                gameType: "Casino",
                listData: I.value,
                onMoreClick: n[10] || (n[10] = $ => U("Video")),
                onItemClick: t(d)
            }, {
                head: A( () => {
                    var $;
                    return [ft, e("div", {
                        class: "right-more",
                        onClick: n[9] || (n[9] = E => t(l)("video"))
                    }, r(($ = I.value) == null ? void 0 : $.length) + " Games", 1)]
                }
                ),
                _: 1
            }, 8, ["listData", "onItemClick"]), T(F, {
                class: "lottery",
                gameType: "Card Games",
                listData: S.value,
                onMoreClick: n[12] || (n[12] = $ => U("Chess")),
                onItemClick: n[13] || (n[13] = $ => ee($, "chess"))
            }, {
                head: A( () => {
                    var $;
                    return [kt, e("div", {
                        class: "right-more",
                        onClick: n[11] || (n[11] = E => t(l)("chess"))
                    }, r(($ = S.value) == null ? void 0 : $.length) + " Games", 1)]
                }
                ),
                _: 1
            }, 8, ["listData"]), T(F, {
                class: "lottery",
                gameType: "Fishing",
                listData: N.value,
                onMoreClick: n[15] || (n[15] = $ => U("Fish")),
                onItemClick: t(d)
            }, {
                head: A( () => {
                    var $;
                    return [wt, e("div", {
                        class: "right-more",
                        onClick: n[14] || (n[14] = E => t(l)("fish"))
                    }, r(($ = N.value) == null ? void 0 : $.length) + " Games", 1)]
                }
                ),
                _: 1
            }, 8, ["listData", "onItemClick"])])
        }
    }
});
const Ct = P($t, [["__scopeId", "data-v-0760ed1c"], ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Home/rajaHome/lobby.vue"]])
  , ge = u => (Q("data-v-7ad7fdeb"),
u = u(),
Z(),
u)
  , bt = {
    key: 0
}
  , It = ge( () => e("div", {
    class: "left-title"
}, null, -1))
  , St = {
    class: "allGame"
}
  , Tt = {
    class: "gameImg"
}
  , Lt = ["onClick"]
  , jt = {
    key: 1
}
  , Gt = ge( () => e("div", {
    class: "left-title tit-platform"
}, null, -1))
  , At = {
    class: "allGame"
}
  , Rt = {
    class: "gameImg"
}
  , Bt = ["onClick"]
  , Dt = {
    class: "win-odds"
}
  , Pt = {
    class: "allGame"
}
  , Ht = {
    class: "gameImg"
}
  , Mt = ["onClick"]
  , Nt = {
    class: "win-odds"
}
  , Ut = {
    key: 2,
    class: "allGameMain"
}
  , zt = {
    class: "allGame"
}
  , xt = {
    class: "gameImg"
}
  , Ot = ["onClick"]
  , Wt = ge( () => e("p", null, "Card Games", -1))
  , Et = {
    key: 3,
    class: "allGameMain"
}
  , Ft = {
    class: "allGame"
}
  , Jt = {
    class: "gameImg"
}
  , qt = ["onClick"]
  , Kt = {
    key: 4,
    class: "allGameMain"
}
  , Vt = {
    class: "allGame"
}
  , Xt = {
    class: "gameImg"
}
  , Yt = ["onClick"]
  , Qt = H({
    __name: "gameList",
    props: {
        activeType: {
            type: String,
            required: !0
        }
    },
    setup(u) {
        const g = u
          , C = fe("useHomeHook")
          , {homeState: a, onItemClick: p, isSassLotteryGame: h, openThirdGame: d, gol2: v} = C
          , l = J()
          , m = ne()
          , _ = j( () => a.allGameList[g.activeType.toLocaleLowerCase()] || [])
          , k = [{
            value: 1,
            path: "WinGo"
        }, {
            value: 3,
            path: "5D"
        }, {
            value: 2,
            path: "K3"
        }, {
            value: 4,
            path: "WinTrx"
        }, {
            value: 5,
            path: "XoSo"
        }, {
            value: 6,
            path: "XoSo"
        }, {
            value: 7,
            path: "Binguo"
        }, {
            value: 8,
            path: "4D"
        }]
          , B = c => {
            if (h(c))
                return d({
                    ...c,
                    vendorCode: "ARLottery"
                });
            l.push({
                name: "AllLotteryGames-" + k[k.findIndex(w => w.value === c.id)].path,
                query: {
                    id: c.id
                }
            })
        }
          , b = (c, w) => {
            sessionStorage.setItem("slotGamesList", JSON.stringify(a.allGameList[w])),
            sessionStorage.setItem("gameType", JSON.stringify(w)),
            sessionStorage.setItem("clickedItem", JSON.stringify(c)),
            l.push({
                name: "AllOnlineGames"
            })
        }
        ;
        return (c, w) => {
            var N, I;
            const S = x("lazy");
            return c.activeType === "Lottery" ? (s(),
            o("div", bt, [It, e("div", St, [(s(!0),
            o(L, null, G(_.value, i => (s(),
            o("div", {
                class: "lotteryList",
                key: i.categoryCode
            }, [e("section", Tt, [D(e("img", {
                onClick: M => B(i)
            }, null, 8, Lt), [[S, i.categoryImg]])]), e("p", null, r(c.activeType), 1), e("div", null, r(i.categoryCode), 1)]))), 128))])])) : c.activeType === "Popular" ? (s(),
            o("div", jt, [Gt, e("div", At, [(s(!0),
            o(L, null, G((N = _.value) == null ? void 0 : N.platformList, i => (s(),
            o("div", {
                class: "lotteryList",
                key: i.categoryCode
            }, [e("section", Rt, [D(e("img", {
                onClick: M => t(p)(i)
            }, null, 8, Bt), [[S, i.img]])]), e("div", Dt, [e("span", null, r(c.$t("Chances")), 1), e("span", null, r(i.winOdds) + "%", 1), e("div", {
                class: "win-p",
                style: ce({
                    width: `${Math.min(i.winOdds, 100)}%`
                })
            }, null, 4)])]))), 128))]), e("div", {
                class: z(["left-title tit-popular", "tit-" + c.activeType])
            }, null, 2), e("div", Pt, [(s(!0),
            o(L, null, G((I = _.value) == null ? void 0 : I.clicksTopList, i => (s(),
            o("div", {
                class: "lotteryList",
                key: i.categoryCode
            }, [e("section", Ht, [D(e("img", {
                onClick: M => t(p)(i)
            }, null, 8, Mt), [[S, i.imgUrl]])]), e("div", Nt, [e("span", null, r(c.$t("Chances")), 1), e("span", null, r(i.winOdds) + "%", 1), e("div", {
                class: "win-p",
                style: ce({
                    width: `${Math.min(i.winOdds, 100)}%`
                })
            }, null, 4)])]))), 128))]), t(m).token ? (s(),
            o("div", {
                key: 0,
                class: "raja_btn",
                onClick: w[0] || (w[0] = i => t(v)("popular"))
            }, r(c.$t("viewAll")), 1)) : f("v-if", !0)])) : c.activeType === "Chess" ? (s(),
            o("div", Ut, [e("div", {
                class: z(["left-title", "tit-" + c.activeType])
            }, null, 2), e("div", zt, [(s(!0),
            o(L, null, G(_.value, i => (s(),
            o("div", {
                class: "lotteryList",
                key: i.categoryCode
            }, [e("section", xt, [D(e("img", {
                onClick: M => b(i, "chess")
            }, null, 8, Ot), [[S, i.img]])]), Wt, e("div", null, r(i.vendorCode), 1)]))), 128))])])) : ["Slot"].includes(c.activeType) ? (s(),
            o("div", Et, [e("div", {
                class: z(["left-title", "tit-" + c.activeType])
            }, null, 2), e("div", Ft, [(s(!0),
            o(L, null, G(_.value, i => (s(),
            o("div", {
                class: "lotteryList",
                key: i.categoryCode
            }, [e("section", Jt, [D(e("img", {
                onClick: M => b(i, c.activeType.toLocaleLowerCase())
            }, null, 8, qt), [[S, i.img]])]), e("p", null, r(c.activeType), 1), e("div", null, r(t(de)(i.vendorCode)), 1)]))), 128))])])) : (s(),
            o("div", Kt, [e("div", {
                class: z(["left-title", "tit-" + c.activeType])
            }, null, 2), e("div", Vt, [(s(!0),
            o(L, null, G(_.value, i => (s(),
            o("div", {
                class: "lotteryList",
                key: i.categoryCode
            }, [e("section", Xt, [D(e("img", {
                onClick: M => t(p)(i)
            }, null, 8, Yt), [[S, i.img]])]), e("p", null, r(c.activeType === "Flash" ? "Mini Games" : c.activeType), 1), e("div", null, r(t(de)(i.gameNameEn || i.vendorCode)), 1)]))), 128))]), t(m).token && ["Flash", "Fish"].includes(c.activeType) ? (s(),
            o("div", {
                key: 0,
                class: "raja_btn",
                onClick: w[1] || (w[1] = i => t(v)(c.activeType.toLowerCase()))
            }, r(c.$t("viewAll")), 1)) : f("v-if", !0)]))
        }
    }
});
const Zt = P(Qt, [["__scopeId", "data-v-7ad7fdeb"], ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Home/rajaHome/gameList.vue"]])
  , es = {
    class: "game"
}
  , ts = {
    key: 0,
    class: "sticky nav"
}
  , ss = ["onClick"]
  , os = ["onClick"]
  , ns = H({
    __name: "game",
    setup(u) {
        const g = [{
            type: "",
            label: "Lobby",
            icon: "lobby"
        }, {
            type: "Lottery",
            label: "Lottery",
            icon: "lottery"
        }, {
            type: "Popular",
            label: "Popular",
            icon: "popular"
        }, {
            type: "Flash",
            label: "Mini Games",
            icon: "miniGame"
        }, {
            type: "Slot",
            label: "Slots",
            icon: "slots"
        }, {
            type: "Sport",
            label: "Sports",
            icon: "sports"
        }, {
            type: "Video",
            label: "Casino",
            icon: "casino"
        }, {
            type: "Chess",
            label: "Card",
            icon: "card"
        }, {
            type: "Fish",
            label: "Fishing",
            icon: "fishing"
        }]
          , C = ["Lottery", "Flash", "Slot", "Fish", "Popular", "Video", "Sport", "Chess"]
          , a = O();
        Te("useHomeHook", a);
        const {t: p} = oe()
          , {getGameType: h, homeState: d, getAllGame: v} = a
          , l = R("")
          , m = Le([])
          , _ = R(null)
          , k = async () => {
            await h(),
            d.gameTypeList.length > 0 && (d.gameTypeList.forEach(S => {
                S.state === 1 && m.push({
                    isShow: S.state === 1,
                    title: p("code" + S.typeNameCode),
                    img: S.categoryImg,
                    key: S.categoryCode.toLocaleLowerCase()
                })
            }
            ),
            sessionStorage.setItem("gameMenu", JSON.stringify(m)))
        }
        ;
        function B(S, N, I=!1) {
            l.value = S;
            const i = N.currentTarget;
            if (_.value) {
                const M = _.value
                  , U = M.offsetWidth
                  , ee = i.offsetLeft - M.offsetLeft
                  , ae = i.offsetWidth;
                console.log("容器，目标左，目标宽", U, ee, ae);
                const y = Math.max(0, ee - (U - ae) / 2);
                M.scrollTo({
                    left: y,
                    behavior: "smooth"
                })
            }
            I && _.value && window.scrollTo({
                top: _.value.offsetTop - 24,
                behavior: "smooth"
            })
        }
        const b = S => {
            l.value = S
        }
          , c = R(!1)
          , w = () => {
            if (_.value) {
                const S = _.value.getBoundingClientRect().top - 40;
                c.value = S <= 0
            }
        }
        ;
        return se( () => {
            window.addEventListener("scroll", w)
        }
        ),
        ke( () => {
            window.removeEventListener("scroll", w)
        }
        ),
        k(),
        v(),
        (S, N) => (s(),
        o(L, null, [e("div", es, [c.value ? (s(),
        o("div", ts, [(s(),
        o(L, null, G(g, I => e("div", {
            key: I.type,
            class: z([l.value === I.type && "active", I.icon]),
            onClick: i => B(I.type, i, !0)
        }, null, 10, ss)), 64))])) : f("v-if", !0), e("div", {
            class: "nav",
            ref_key: "navRef",
            ref: _
        }, [(s(),
        o(L, null, G(g, I => e("div", {
            key: I.type,
            class: z([l.value === I.type && "active", I.icon]),
            onClick: i => B(I.type, i)
        }, null, 10, os)), 64))], 512)]), l.value == "" ? (s(),
        X(Ct, {
            key: 0,
            onChangeType: b
        })) : f("v-if", !0), C.includes(l.value) ? (s(),
        X(Zt, {
            key: 1,
            activeType: l.value
        }, null, 8, ["activeType"])) : f("v-if", !0)], 64))
    }
});
const as = P(ns, [["__scopeId", "data-v-d893fb78"], ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Home/rajaHome/game.vue"]])
  , ls = u => (Q("data-v-f8aa2def"),
u = u(),
Z(),
u)
  , is = {
    class: "p3_winner"
}
  , rs = ls( () => e("div", {
    class: "title"
}, null, -1))
  , cs = {
    class: "p3_winner-wrapper"
}
  , ds = {
    class: "info"
}
  , us = {
    class: "name"
}
  , ps = H({
    __name: "winner",
    setup(u) {
        const {homeState: g, getWinInfoDetail: C, getWinInfo: a} = O()
          , p = R(null)
          , h = R(null);
        return se(async () => {
            await C(),
            je(h.value),
            g.winInfoList.length > 0 && (p.value = setInterval(async () => {
                g.winInfoList.unshift(g.winInfoList.pop())
            }
            , 3e3))
        }
        ),
        ke( () => {
            clearInterval(p.value)
        }
        ),
        (d, v) => {
            const l = x("lazy");
            return s(),
            o("div", is, [rs, e("div", cs, [e("div", {
                ref_key: "wrapperRef",
                ref: h
            }, [(s(!0),
            o(L, null, G(t(a).slice(0, 6), m => (s(),
            o("div", {
                class: "p3_winner-wrapper__item",
                key: m
            }, [D(e("img", null, null, 512), [[l, m.imgUrl]]), e("div", ds, [e("div", null, [e("span", us, r(t(ue)(m.nickName)), 1)]), e("div", null, r(d.$t("winningAmountRaja")), 1), e("div", null, r(t(te)(m.amount || 0)), 1)])]))), 128))], 512)])])
        }
    }
});
const _s = P(ps, [["__scopeId", "data-v-f8aa2def"], ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Home/rajaHome/winner.vue"]])
  , vs = u => (Q("data-v-8f34c32e"),
u = u(),
Z(),
u)
  , ms = {
    class: "dailyProfitRank"
}
  , gs = vs( () => e("div", {
    class: "title"
}, null, -1))
  , ys = {
    class: "dailyProfitRank__content"
}
  , hs = {
    class: "dailyProfitRank__content-topThree"
}
  , fs = ["src"]
  , ks = ["data-img"]
  , ws = {
    class: "dailyProfitRank__content-list"
}
  , $s = {
    class: "left-rank"
}
  , Cs = ["src"]
  , bs = ["data-img"]
  , Is = {
    class: "middle-name"
}
  , Ss = {
    class: "right-box"
}
  , Ts = H({
    __name: "rank",
    setup(u) {
        const {t: g} = oe()
          , {homeState: C} = O();
        console.log("homeState", C);
        const a = {
            nickName: g("noData"),
            userPhoto: "",
            price: 0,
            time: "",
            typeName: ""
        };
        he( () => C.rankList, d => {
            p.value.splice(0, d.length, ...d.sort( (v, l) => l.price - v.price).slice(0, 3)),
            h.value.splice(0, d.length, ...d.sort( (v, l) => l.price - v.price).slice(3, 10))
        }
        );
        const p = R([a, a, a])
          , h = R([]);
        return (d, v) => {
            const l = x("lazy");
            return s(),
            o("div", ms, [gs, e("div", ys, [e("div", hs, [(s(!0),
            o(L, null, G(p.value, (m, _) => (s(),
            o("div", {
                class: "dailyProfitRank__content-topThree__item",
                key: _,
                style: ce({
                    order: _ === 0 ? 2 : _ === 2 ? 3 : 1,
                    top: _ === 0 ? "0" : "30px"
                })
            }, [e("div", {
                class: z(["avat_icon", {
                    firstIcon: _ === 0
                }])
            }, [t(ye)(m.userPhoto) ? D((s(),
            o("img", {
                key: 1,
                "data-img": t(K)("home", "avatar")
            }, null, 8, ks)), [[l, t(K)("main/Avatar", m.userPhoto)]]) : (s(),
            o("img", {
                key: 0,
                src: t(K)("home", "avatar")
            }, null, 8, fs))], 2), e("span", null, r(t(ue)(m.nickName)), 1), e("span", null, r(t(te)(m.price)), 1)], 4))), 128))]), e("div", ws, [(s(!0),
            o(L, null, G(h.value, (m, _) => (s(),
            o("div", {
                class: z(["dailyProfitRank__content-list__item", `itemW-${_}`]),
                key: _
            }, [e("span", $s, r(_ + 4), 1), t(ye)(m.userPhoto) ? D((s(),
            o("img", {
                key: 1,
                "data-img": t(K)("home", "avatar")
            }, null, 8, bs)), [[l, t(K)("main/Avatar", m.userPhoto)]]) : (s(),
            o("img", {
                key: 0,
                src: t(K)("home", "avatar")
            }, null, 8, Cs)), e("span", Is, r(t(ue)(m.nickName)), 1), f(' <span class="middle-name">{{ formatString(item.nickName, 10) }}</span> '), e("span", Ss, r(t(te)(m.price)), 1)], 2))), 128))])])])
        }
    }
});
const Ls = P(Ts, [["__scopeId", "data-v-8f34c32e"], ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Home/rajaHome/rank.vue"]])
  , js = u => (Q("data-v-fecc8fa2"),
u = u(),
Z(),
u)
  , Gs = {
    class: "payMethod"
}
  , As = {
    class: "title"
}
  , Rs = js( () => e("div", {
    class: "pay-cont"
}, null, -1))
  , Bs = {
    class: "payMethod"
}
  , Ds = {
    class: "title"
}
  , Ps = ["href"]
  , Hs = H({
    __name: "team",
    setup(u) {
        oe(),
        J(),
        Y();
        const g = Y();
        let C = R([]);
        O(),
        j( () => g.getIsCanAppDownload);
        const a = j( () => [{
            name: "insta",
            link: "https://www.instagram.com/rajagames.world/"
        }, {
            name: "facebook",
            link: "https://www.facebook.com/rajagames.in"
        }, {
            name: "x",
            link: "https://x.com/rajagames_"
        }, {
            name: "youtob",
            link: "https://www.youtube.com/@rajagames_india"
        }, {
            name: "tg",
            link: "https://t.me/RajaGamesChannel"
        }, {
            name: "whatApp",
            link: "https://whatsapp.com/channel/0029VawYzzy23n3leWsoJq1x"
        }])
          , p = async () => {
            const h = await we(Pe());
            h && (C.value = h.data || [])
        }
        ;
        return se( () => {
            p()
        }
        ),
        (h, d) => (s(),
        o(L, null, [e("div", Gs, [e("div", As, r(h.$t("supportedMethods")), 1), Rs]), e("div", Bs, [e("div", Ds, r(h.$t("followUs")), 1), e("ul", null, [(s(!0),
        o(L, null, G(a.value, v => (s(),
        o("li", {
            key: v.name,
            class: z(v.name)
        }, [e("a", {
            href: v.link,
            target: "_blank"
        }, null, 8, Ps)], 2))), 128))])]), f('	<div class="payMethod">'), f('		<div class="titleImg"></div>'), f('		<p class="titleText">RAJA GAMES is owned and operated by Medium Rare India Pvt. Ltd., registration number: U12345KA2024PTC123456, registered address: 123 MG Road, Bengaluru, Karnataka, India. Contact us at support@rajagames.com. Payment agent company is Medium Rare Limited with address 45 Park Street, Level 3, Kolkata, West Bengal, India, and Registration number: HE 410775.</p>'), f("	</div>")], 64))
    }
});
const Ms = P(Hs, [["__scopeId", "data-v-fecc8fa2"], ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Home/rajaHome/team.vue"]])
  , Ns = u => (Q("data-v-49091335"),
u = u(),
Z(),
u)
  , Us = {
    class: "homeNav"
}
  , zs = Ns( () => e("div", {
    class: "homeNavTitle"
}, null, -1))
  , xs = {
    class: "tip"
}
  , Os = {
    class: "picContainer"
}
  , Ws = {
    class: "multiple"
}
  , Es = {
    class: "gameName"
}
  , Fs = {
    class: "bonusAmount"
}
  , Js = H({
    __name: "bigaward",
    setup(u) {
        const {homeState: g} = O()
          , C = ne();
        Y();
        const a = R(0)
          , p = R()
          , h = j( () => {
            var l;
            return ve(((l = g.allGameList) == null ? void 0 : l.awardrecordlist) || [], 3)
        }
        )
          , d = l => {
            a.value = l
        }
          , v = () => {
            He.push({
                name: "SuperJackpot"
            })
        }
        ;
        return (l, m) => {
            const _ = x("lazy");
            return s(),
            o("div", Us, [zs, e("div", xs, [Ge(r(l.$t("bigAward")) + r(l.$t("cpsTip4")) + " ", 1), f("			<span>{{ currency(settingS.jackportMaxReswadAmount)}}</span>")]), T(t(_e), {
                class: "my-swipe",
                ref_key: "swipeRef",
                ref: p,
                autoplay: 3e3,
                onChange: d,
                "lazy-render": !1,
                "show-indicators": !1
            }, {
                default: A( () => [(s(!0),
                o(L, null, G(h.value, (k, B) => (s(),
                X(t(pe), {
                    key: B
                }, {
                    default: A( () => [e("div", Os, [(s(!0),
                    o(L, null, G(k, (b, c) => D((s(),
                    o("div", {
                        alt: "",
                        key: c
                    }, [e("div", Ws, r(b.multiple) + "X", 1), D(e("img", null, null, 512), [[_, b.imgUrl]]), e("div", Es, r(b.gameName), 1), e("div", Fs, r(t(te)(b.bonusAmount)), 1)])), [[_, b.imgUrl]])), 128))])]),
                    _: 2
                }, 1024))), 128))]),
                _: 1
            }, 512), t(C).token ? (s(),
            o("div", {
                key: 0,
                class: "raja_btn",
                onClick: v
            }, r(l.$t("jackEnter")), 1)) : f("v-if", !0)])
        }
    }
});
const qs = P(Js, [["__scopeId", "data-v-49091335"], ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Home/rajaHome/bigaward.vue"]])
  , Ks = "/assets/png/rewardCenter-f8f2277a.png"
  , Vs = "/assets/png/tg_bg-8a7ff21e.png"
  , Xs = "/assets/png/turntable_icon-9b14cf81.png"
  , Ys = {
    class: "float"
}
  , Qs = H({
    __name: "Turntable",
    setup(u) {
        Ae(I => ({
            "d9cf7d89-rewardCenterBgUrl": c.value,
            "d9cf7d89-bigTurntableBgUrl": S.value,
            "d9cf7d89-telegramBgUrl": w.value,
            "d9cf7d89-changlongIconUrl": N.value
        }));
        const g = J()
          , C = R()
          , a = Y()
          , {store: p} = me()
          , h = ne()
          , {isAlowGame: d, goChangLong: v, showChanglong: l} = O()
          , {onTriggerGoogle: m} = Ne()
          , _ = async () => {
            if (!h.token) {
                g.push({
                    name: "login"
                });
                return
            }
            await d("", v)
        }
          , k = () => {
            if (!h.token) {
                g.push({
                    name: "login"
                });
                return
            }
            g.push({
                name: "Turntable"
            })
        }
          , B = () => {
            if (!h.token) {
                g.push({
                    name: "login"
                });
                return
            }
            p.rewardCenter = !0,
            m("reward_center_click")
        }
          , b = I => {
            I && window.open(I)
        }
          , c = j( () => `url('${a.getBonusCenterImgUrl || Ks}')`)
          , w = j( () => `url('${a.getTelegramImgUrl || Vs}')`)
          , S = j( () => `url('${a.getBigTurntableImgUrl || Xs}')`)
          , N = j( () => `url('${a.getLotteryDragonIcon || Me}')`);
        return (I, i) => {
            const M = x("scrollhide");
            return D((s(),
            o("div", Ys, [f(" 奖金弹窗 "), t(a).getIsShowRewardCenter ? (s(),
            o("div", {
                key: 0,
                class: "rewardCenter float-entry",
                onClick: B
            })) : f("v-if", !0), f(" 抽奖转盘组件 "), t(a).getOpenTurntable ? (s(),
            o("div", {
                key: 1,
                class: "turntable-lottery float-entry",
                onClick: k
            })) : f("v-if", !0), f(" 大转盘组件 "), t(a).getBigTurntableLink ? (s(),
            o("div", {
                key: 2,
                ref_key: "turntableId",
                ref: C,
                class: "turntable float-entry",
                onClick: i[0] || (i[0] = U => b(t(a).getBigTurntableLink))
            }, null, 512)) : f("v-if", !0), f(" Telegram组件 "), t(a).getTelegramExternalLink ? (s(),
            o("div", {
                key: 3,
                class: "turntable-telegram float-entry",
                onClick: i[1] || (i[1] = U => b(t(a).getTelegramExternalLink))
            })) : f("v-if", !0), f(" 长龙组件 "), t(l) ? (s(),
            o("div", {
                key: 4,
                class: "changlongEnter float-entry",
                onClick: _
            })) : f("v-if", !0)])), [[M]])
        }
    }
});
const Zs = P(Qs, [["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/common/Turntable.vue"]])
  , eo = ["src"]
  , to = {
    class: "bonus-con"
}
  , so = {
    class: "bonus"
}
  , oo = {
    class: "text"
}
  , no = ["src"]
  , ao = {
    class: "text"
}
  , lo = H({
    __name: "DownloadPWA",
    setup(u) {
        const g = Ce()
          , {t: C} = oe()
          , a = Y()
          , {onDown: p} = O()
          , {store: h} = me();
        console.log("当前下载奖励金额", h.downAppRewardBonusAmount),
        j( () => a.isOpenDownAppRewardSwitch);
        const d = j( () => (a == null ? void 0 : a.downAppBonusAmount) ?? 0)
          , v = j( () => a.isShowDownAppBonusAmountSwitch);
        return (l, m) => t(g).apk.value != t(Ue).FullApk ? (s(),
        o(L, {
            key: 0
        }, [v.value ? (s(),
        o("div", {
            key: 0,
            class: "btn pwa-btn",
            onClick: m[0] || (m[0] = (..._) => t(p) && t(p)(..._))
        }, [e("img", {
            class: "icon",
            src: t(a).getWebIco
        }, null, 8, eo), e("div", to, [e("div", so, r(t(C)("getMoney", [t(te)(d.value, "", 0)])), 1), e("div", oo, r(t(C)("addToDesktop")), 1)])])) : (s(),
        o("div", {
            key: 1,
            class: "btn pwa-btn",
            onClick: m[1] || (m[1] = (..._) => t(p) && t(p)(..._))
        }, [e("img", {
            class: "icon",
            src: t(a).getWebIco
        }, null, 8, no), e("div", ao, r(t(C)("addToDesktop")), 1)]))], 64)) : f("v-if", !0)
    }
});
const io = P(lo, [["__scopeId", "data-v-b3bd7e49"], ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/common/DownloadPWA.vue"]]);
const ro = {}
  , co = {
    class: "point point-flicker"
};
function uo(u, g) {
    return s(),
    o("div", co)
}
const po = P(ro, [["render", uo], ["__scopeId", "data-v-c10b67fb"], ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/common/Point.vue"]])
  , _o = ["src"]
  , vo = {
    class: "content__right"
}
  , mo = {
    class: "rajaHome"
}
  , go = {
    key: 0,
    class: "nologin"
}
  , yo = {
    class: "raja-icon"
}
  , ho = {
    class: "promptHeader"
}
  , fo = ["innerHTML"]
  , ko = {
    class: "Laundry-Con"
}
  , wo = {
    class: "Laundry-Con_tip"
}
  , $o = {
    class: "Landty-Con-tips"
}
  , Co = H({
    __name: "rajaHome",
    setup(u) {
        const {projectIcon: g, showChanglong: C} = O()
          , a = ne()
          , p = J()
          , {closeLaundry: h, closePrompt: d, store: v, promptContent: l, beforeClosePrompt: m} = me()
          , {getSelfCustomerServiceLink: _} = $e({
            ServerType: 2
        });
        R(0),
        Ce();
        function k() {
            p.push({
                name: "Messages"
            })
        }
        function B() {
            _()
        }
        const b = () => {
            h(),
            p.push({
                name: "SuperJackpot"
            })
        }
        ;
        return (c, w) => {
            const S = re("svg-icon")
              , N = re("NavBar")
              , I = re("van-dialog");
            return s(),
            o(L, null, [T(N, {
                class: "rajaNav"
            }, {
                left: A( () => [e("img", {
                    style: {
                        height: "40px"
                    },
                    src: t(g),
                    alt: ""
                }, null, 8, _o)]),
                right: A( () => [e("div", vo, [e("div", {
                    class: "message",
                    onClick: k
                }, [T(S, {
                    name: "notification"
                }), D(T(po, {
                    class: "point"
                }, null, 512), [[Re, !c.isRead]])]), f(' <div v-if="isAppDownload" class="homeIcon down" @click="onDown"></div> '), e("i", {
                    class: "rajaCustomer",
                    onClick: B
                })])]),
                _: 1
            }), e("div", mo, [t(a).getToken ? f("v-if", !0) : (s(),
            o("div", go, [e("div", {
                class: "nav-btn login",
                onClick: w[0] || (w[0] = i => t(p).push({
                    name: "login"
                }))
            }, r(c.$t("login")), 1), e("div", {
                class: "nav-btn",
                onClick: w[1] || (w[1] = i => t(p).push({
                    name: "register"
                }))
            }, r(c.$t("register")), 1)])), T(Ee), T(ot, {
                isShowButton: !0
            }), e("div", yo, [e("div", {
                class: "raja_trun",
                onClick: w[2] || (w[2] = i => t(p).push({
                    name: "Turntable"
                }))
            }), e("div", {
                class: "raja_vip",
                onClick: w[3] || (w[3] = i => t(p).push({
                    name: "vip"
                }))
            }), f(`			<svg-icon name="raja_trun" @click="router.push({ name: 'Turntable' })"/>`), f(`			<svg-icon name="raja_vip" @click="router.push({ name: 'vip' })"/>`)]), T(as), T(qs), f(" 中奖信息 "), T(_s), f(" 今日盈利排行榜 "), T(Ls), T(Ms)]), f("下载PWA应用"), T(io), T(Zs), f(" 邀请转盘 "), f(" <InviteTurntable /> "), T(I, {
                show: t(v).prompt,
                "onUpdate:show": w[4] || (w[4] = i => t(v).prompt = i),
                "confirm-button-text": c.$t("confirm"),
                onConfirm: t(d),
                "before-close": t(m)
            }, {
                default: A( () => [e("div", ho, r(t(l).title), 1), e("div", {
                    class: "promptContent",
                    innerHTML: t(l).siteMessage
                }, null, 8, fo)]),
                _: 1
            }, 8, ["show", "confirm-button-text", "onConfirm", "before-close"]), T(Qe, {
                show: t(v).laundry,
                "onUpdate:show": w[5] || (w[5] = i => t(v).laundry = i),
                onConfirm: b,
                "show-cancel-btn": !1,
                confirmText: "OK",
                title: c.$t("congratulations")
            }, {
                content: A( () => [e("div", ko, [e("div", wo, r(c.$t("getSuper")), 1), e("div", $o, r(c.$t("getRewards")), 1)])]),
                _: 1
            }, 8, ["show", "title"])], 64)
        }
    }
});
const bo = P(Co, [["__scopeId", "data-v-2564a95f"], ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/home/other/rajaHome.vue"]])
  , Lo = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: bo
}, Symbol.toStringTag, {
    value: "Module"
}));
export {Qe as D, Ee as N, Lo as r};
