import {
    H as T,
    C,
    O as l,
    J as p,
    P as I,
    R as D,
    K as e,
    Q as S,
    an as G,
    M as x,
    N as B,
    ay as M,
    ao as E,
    aD as se,
    n as le,
    D as J,
    az as z,
    aw as F,
    A as oe,
    T as ae,
    I as ee,
    aA as re,
    r as g,
    at as O,
    au as $,
    aB as Ee,
    aC as xe,
    aS as Be,
    aT as he,
    Y as We,
    aq as te,
    a0 as ke,
    W as qe,
    a7 as je,
    F as Fe,
    ax as ze,
    X as Pe
} from "./common.modules-6e40a8be.js";
import {
    i as U,
    y as Ge,
    b as ye,
    _ as H,
    g as Ve
} from "./page-activity-ActivityDetail-dd640e64.js";
const Xe = {
        class: "hot_container"
    },
    Me = {
        key: 0,
        class: "platform"
    },
    Je = {
        key: 0,
        class: "title"
    },
    Ue = {
        class: "list"
    },
    Ke = ["onClick"],
    Ye = {
        class: "item"
    },
    Qe = ["src", "data-img"],
    Ze = {
        key: 0,
        class: "win-odds"
    },
    et = {
        key: 0,
        class: "title"
    },
    tt = {
        class: "list"
    },
    at = ["onClick"],
    nt = {
        class: "item"
    },
    st = ["src", "data-img"],
    lt = {
        key: 0,
        class: "win-odds"
    },
    it = T({
        __name: "HotGameItem",
        props: {
            platformList: {
                type: Array,
                required: !0
            },
            clicksTopList: {
                type: Array,
                required: !0
            },
            isAll: {
                type: Boolean,
                required: !0
            }
        },
        emits: ["onItemClick"],
        setup(t, {
            emit: a
        }) {
            const {
                platformList: n,
                clicksTopList: v
            } = t, {
                homeState: s
            } = U(), d = C(() => JSON.parse(JSON.stringify(s.allGameList))), k = se(() => le(() =>
                import ("./gameHot-8fbafdab.js"), ["assets/js/gameHot-8fbafdab.js", "assets/js/common.modules-6e40a8be.js", "assets/css/common-05d2aa17.css", "assets/js/page-activity-ActivityDetail-dd640e64.js", "assets/js/page-turntable-assets-d6267459.js", "assets/js/native/index-c99be19a.js", "assets/js/en-cbb8c2f8.js", "assets/css/page-activity-ActivityDetail-a597c4a3.css"])), u = se(() => le(() =>
                import ("./gameRec-366fd00c.js"), ["assets/js/gameRec-366fd00c.js", "assets/js/common.modules-6e40a8be.js", "assets/css/common-05d2aa17.css", "assets/js/page-activity-ActivityDetail-dd640e64.js", "assets/js/page-turntable-assets-d6267459.js", "assets/js/native/index-c99be19a.js", "assets/js/en-cbb8c2f8.js", "assets/css/page-activity-ActivityDetail-a597c4a3.css"])), r = se(() => le(() =>
                import ("./noticeBarHot-60c6658e.js"), ["assets/js/noticeBarHot-60c6658e.js", "assets/js/common.modules-6e40a8be.js", "assets/css/common-05d2aa17.css", "assets/js/page-activity-ActivityDetail-dd640e64.js", "assets/js/page-turntable-assets-d6267459.js", "assets/js/native/index-c99be19a.js", "assets/js/en-cbb8c2f8.js", "assets/css/page-activity-ActivityDetail-a597c4a3.css"]));
            let _ = n,
                f = v;
            console.log("platformList ", n), n || (_ = d.value.popular.platformList, f = d.value.popular.clicksTopList);
            const i = Ge(),
                y = h => {
                    a("onItemClick", h)
                };
            return (h, b) => {
                var o, A;
                return l(), p("div", Xe, [((o = I(_)) == null ? void 0 : o.length) > 0 && !h.isAll ? (l(), p("div", Me, [h.isAll ? G("v-if", !0) : (l(), p("div", Je, [D(I(u), {
                    class: "gameRec"
                }), e("span", null, S(h.$t("platRecom")), 1)])), e("div", Ue, [(l(!0), p(x, null, B(I(_), m => (l(), p("div", {
                    key: m.vendorId,
                    onClick: L => y(m)
                }, [e("div", Ye, [D(I(k), {
                    class: "hot_bage"
                }), e("img", {
                    src: m.imgUrl,
                    alt: "",
                    "data-img": I(ye)("images", "avatar")
                }, null, 8, Qe)]), I(i).isShowHotGameWinOdds ? (l(), p("div", Ze, [e("span", null, S(h.$t("winOdds")), 1), e("span", null, S(m.winOdds) + "%", 1), e("div", {
                    class: "win-p",
                    style: M({
                        width: `${Math.min(m.winOdds,100)}%`
                    })
                }, null, 4)])) : G("v-if", !0)], 8, Ke))), 128))])])) : G("v-if", !0), ((A = I(_)) == null ? void 0 : A.length) > 0 ? (l(), p("div", {
                    key: 1,
                    class: E(["popular", {
                        pupularAll: h.isAll
                    }])
                }, [h.isAll ? G("v-if", !0) : (l(), p("div", et, [D(I(r), {
                    class: "hotGames"
                }), e("span", null, S(h.$t("hot")), 1)])), e("div", tt, [(l(!0), p(x, null, B(I(f), m => (l(), p("div", {
                    key: m.vendorId,
                    onClick: L => y(m)
                }, [e("div", nt, [e("img", {
                    src: m.imgUrl,
                    alt: "",
                    "data-img": I(ye)("images", "avatar")
                }, null, 8, st)]), I(i).isShowHotGameWinOdds ? (l(), p("div", lt, [e("span", null, S(h.$t("winOdds")), 1), e("span", null, S(m.winOdds) + "%", 1), e("div", {
                    class: "win-p",
                    style: M({
                        width: `${Math.min(m.winOdds,100)}%`
                    })
                }, null, 4)])) : G("v-if", !0)], 8, at))), 128))])], 2)) : G("v-if", !0)])
            }
        }
    });
const ot = H(it, [
        ["__scopeId", "data-v-d06787cb"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Home/RedHome/GameList/HotGameItem.vue"]
    ]),
    rt = ["onClick"],
    ct = T({
        __name: "OnlineGamesItem",
        props: {
            gameData: {
                type: Array,
                required: !0
            },
            isAll: {
                type: Boolean,
                required: !0
            },
            gameType: {
                type: String,
                required: !0
            }
        },
        emits: ["onItemClick"],
        setup(t, {
            emit: a
        }) {
            const n = t,
                v = C(() => n.isAll ? n.gameData : n.gameData.length > 8 ? n.gameData.slice(0, 8) : n.gameData),
                s = d => {
                    a("onItemClick", d)
                };
            return J(() => {}), (d, k) => {
                const u = z("lazy");
                return l(), p("div", {
                    class: E(["minGame_container", {
                        all_game: d.isAll
                    }])
                }, [(l(!0), p(x, null, B(v.value, r => (l(), p("div", {
                    class: E(["onlineGamesItem", d.gameType]),
                    key: r.gameID,
                    onClick: _ => s(r)
                }, [F((l(), p("img", {
                    class: E(d.gameType === "fish" ? "fish_img" : "min_game_img"),
                    key: r.gameID
                }, null, 2)), [
                    [u, r.img]
                ])], 10, rt))), 128))], 2)
            }
        }
    });
const ut = H(ct, [
        ["__scopeId", "data-v-860d7030"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Home/RedHome/GameList/OnlineGamesItem.vue"]
    ]),
    dt = {
        class: "lottery_container"
    },
    vt = ["onClick"],
    mt = T({
        __name: "LotterySlotItem",
        props: {
            gameData: {
                type: Array,
                required: !0
            },
            isAll: {
                type: Boolean,
                required: !0
            }
        },
        setup(t) {
            const {
                isAlowGame: a,
                openThirdGame: n,
                isSassLotteryGame: v
            } = U(), {
                t: s
            } = oe(), d = ae(), k = f => {
                if (f) {
                    let i = f;
                    switch (i) {
                        case "Trx Win Go":
                            i = "Trx Win";
                            break;
                        case "FXOSO":
                            i = s("FXOSO");
                        default:
                            i = i
                    }
                    return i
                }
                return ""
            }, u = f => {
                if (f) {
                    let i = [];
                    switch (f) {
                        case "Win Go":
                        case "Trx Win Go":
                            i = [s("lotteryHintStr1"), s("lotteryHintStr2")];
                            break;
                        case "5D":
                        case "K3":
                            i = [s("lotteryHintStr3"), s("lotteryHintStr4")];
                            break;
                        case "XOSO":
                        case "FXOSO":
                            i = [s("lotteryHintStr5"), s("lotteryHintStr6")];
                            break;
                        case "Bingo18":
                            i = [s("lotteryHintStr5"), s("lotteryHintStr6")];
                            break;
                        case "4D":
                            i = [s("lotteryHintStr7"), s("lotteryHintStr6")];
                            break;
                        case "MotoRace":
                            i = [s("moto8"), s("moto9")];
                            break;
                        case "VideoWinGo":
                            i = [s("VideoWinGoTip"), s("VideoWinGoTip2")];
                            break;
                        default:
                            i = []
                    }
                    return i
                }
                return ""
            }, r = [{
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
            }], _ = f => {
                if (v(f)) return n({ ...f,
                    vendorCode: "ARLottery"
                });
                d.push({
                    name: "AllLotteryGames-" + r[r.findIndex(i => i.value === f.id)].path,
                    query: {
                        id: f.id
                    }
                })
            };
            return (f, i) => {
                const y = z("lazy");
                return l(), p("div", dt, [(l(!0), p(x, null, B(f.gameData, h => (l(), p("div", {
                    class: "lotterySlotItem",
                    key: h.id,
                    onClick: b => I(a)(h, _)
                }, [F(e("img", null, null, 512), [
                    [y, h.categoryImg]
                ]), e("span", null, S(k(h.categoryCode)), 1), e("h4", null, [e("div", null, S(u(h.categoryCode)[0]), 1), e("div", null, S(u(h.categoryCode)[1]), 1)])], 8, vt))), 128))])
            }
        }
    });
const _t = H(mt, [
        ["__scopeId", "data-v-acaadf81"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Home/RedHome/GameList/LotterySlotItem.vue"]
    ]),
    ft = {
        class: "lotterySlotItem__container"
    },
    pt = {
        class: "title"
    },
    gt = {
        class: "tit"
    },
    yt = {
        class: "game_img"
    },
    ht = T({
        __name: "OtherGameItem",
        props: {
            info: {
                type: null,
                required: !0
            },
            isAll: {
                type: Boolean,
                required: !0
            },
            gameType: {
                type: String,
                required: !0
            }
        },
        setup(t) {
            const {
                t: a
            } = oe(), n = {
                sport: a("sport"),
                video: a("live"),
                chess: a("chess")
            };
            return (v, s) => {
                const d = z("lazy");
                return l(), p("div", ft, [e("div", pt, [e("div", gt, S(n[v.gameType]), 1), G(' <div class="desc">{{ getArrayKey(rootConfig.gameAllName, info.slotsTypeID) }}</div> ')]), F(e("img", yt, null, 512), [
                    [d, v.info.vendorImg]
                ])])
            }
        }
    });
const kt = H(ht, [
        ["__scopeId", "data-v-1153e4fd"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Home/RedHome/GameList/OtherGameItem.vue"]
    ]),
    Gt = ["onClick"],
    It = {
        class: "gameImg"
    },
    At = T({
        __name: "ElectronicItem",
        props: {
            gameData: {
                type: Array,
                default: []
            },
            isAll: {
                type: Boolean,
                default: !1
            }
        },
        emits: ["handleOpenGame"],
        setup(t, {
            emit: a
        }) {
            const n = t,
                v = C(() => n.isAll ? n.gameData : n.gameData.slice(0, 6)),
                s = d => {
                    a("handleOpenGame", d, "slot")
                };
            return J(() => {}), (d, k) => {
                const u = z("lazy");
                return l(), p("div", {
                    class: E(["onlineGamesItem__container", {
                        allGame: t.isAll
                    }])
                }, [(l(!0), p(x, null, B(v.value, r => (l(), p("div", {
                    key: r.slotsTypeID,
                    class: "item",
                    onClick: _ => s(r)
                }, [F(e("img", It, null, 512), [
                    [u, r.vendorImg]
                ]), G(' <van-image :src="getIcons(`home/dianzi/onlineSlot`, item.slotsName)" class="slot_img">\n				<template v-slot:error>加载失败</template>\n			</van-image> ')], 8, Gt))), 128))], 2)
            }
        }
    });
const St = H(At, [
        ["__scopeId", "data-v-54337c48"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Home/RedHome/GameList/ElectronicItem.vue"]
    ]),
    bt = {
        alt: ""
    },
    wt = T({
        __name: "ElectronicWinRate",
        setup(t) {
            const a = Ge(),
                n = C(() => a.winRate.electronicWinRateImgUrl || ""),
                v = C(() => !!(a.winRate.isShowElectronicWinRateExternalLink && n.value)),
                s = () => {
                    a.winRate.electronicWinRateExternalLink && window.open(a.winRate.electronicWinRateExternalLink)
                };
            return (d, k) => {
                const u = z("lazy");
                return v.value ? (l(), p("div", {
                    key: 0,
                    class: "WinRate",
                    onClick: s
                }, [F(e("img", bt, null, 512), [
                    [u, n.value]
                ])])) : G("v-if", !0)
            }
        }
    });
const Ie = H(wt, [
        ["__scopeId", "data-v-0d36c546"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Home/RedHome/GameList/ElectronicWinRate.vue"]
    ]),
    Lt = {
        class: "slot_list"
    },
    Ct = {
        class: "slot_title"
    },
    $t = {
        class: "slot_img_box"
    },
    Tt = ["onClick"],
    Rt = ["onClick"],
    Ot = T({
        __name: "index",
        setup(t) {
            const a = ae(),
                {
                    getSlotList: n,
                    homeState: v,
                    onItemClick: s
                } = U(),
                d = u => {
                    let r = u;
                    return u.indexOf("_") === -1 ? u : (r = u.split("_")[0], r = r.replace("G9", "9G"), r = r.replace("AG", "PA"), r)
                },
                k = u => {
                    const r = v.allGameList.slot.find(_ => _.slotsName === u.vendorCode);
                    sessionStorage.setItem("slotGamesList", JSON.stringify(v.allGameList.slot)), sessionStorage.setItem("gameType", JSON.stringify("slot")), sessionStorage.setItem("clickedItem", JSON.stringify(r)), a.push({
                        name: "AllOnlineGames"
                    })
                };
            return n(), (u, r) => {
                const _ = ee("svg-icon"),
                    f = z("lazy");
                return l(), p("div", Lt, [D(Ie), (l(!0), p(x, null, B(I(v).slotsGame, i => (l(), p("div", {
                    class: "slot_item",
                    key: i.vendorCode
                }, [e("div", Ct, [G(`				<img :src="getIcons('home/slots', item.vendorCode)" alt="" />`), D(_, {
                    name: i.vendorCode
                }, null, 8, ["name"]), re(" " + S(d(i.vendorCode)) + S(u.$t("electric")), 1)]), e("div", $t, [(l(!0), p(x, null, B(i.childList.slice(0, 6), y => F((l(), p("img", {
                    key: y.gameID + i.vendorCode,
                    onClick: h => I(s)(y)
                }, null, 8, Tt)), [
                    [f, y.img]
                ])), 128))]), e("div", {
                    class: "all_slot",
                    onClick: () => k(i)
                }, S(u.$t("allGame")), 9, Rt)]))), 128))])
            }
        }
    });
const Dt = H(Ot, [
        ["__scopeId", "data-v-1b7d97f8"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Home/Electronic/Slot/index.vue"]
    ]),
    K = t => (Ee("data-v-df3cc798"), t = t(), xe(), t),
    Nt = K(() => e("div", {
        class: "skeleton_hot"
    }, [e("div", {
        class: "hot_tit"
    }), e("div", {
        class: "hot_list"
    }, [e("div"), e("div"), e("div"), e("div"), e("div"), e("div")]), e("div", {
        class: "hot_tit"
    }), e("div", {
        class: "hot_list"
    }, [e("div"), e("div"), e("div"), e("div"), e("div"), e("div"), e("div"), e("div"), e("div")])], -1)),
    Ht = K(() => e("div", {
        class: "skeleton_other"
    }, [e("div"), e("div"), e("div"), e("div")], -1)),
    Et = {
        class: "otherGame"
    },
    xt = K(() => e("div", {
        class: "skeleton_slot"
    }, [e("div"), e("div"), e("div"), e("div"), e("div"), e("div")], -1)),
    Bt = K(() => e("div", {
        class: "skeleton_other"
    }, [e("div"), e("div"), e("div"), e("div")], -1)),
    Wt = K(() => e("div", {
        class: "skeleton_flash"
    }, [e("div"), e("div"), e("div"), e("div"), e("div"), e("div"), e("div"), e("div")], -1)),
    qt = ["src"],
    jt = T({
        __name: "GameListGrid",
        props: {
            currentGame: {
                type: String,
                default: ""
            },
            isAll: {
                type: Boolean,
                default: !1
            }
        },
        setup(t) {
            const a = t,
                n = ae(),
                v = g(!0),
                s = C(() => n.currentRoute.value.name !== "AllGames"),
                {
                    onItemClick: d,
                    getAllGame: k,
                    homeState: u
                } = U(),
                r = C(() => JSON.parse(JSON.stringify(u.allGameList))),
                _ = C(() => a.currentGame === "popular" ? 1 : ["sport", "chess", "video"].includes(a.currentGame) ? 2 : a.currentGame === "lottery" ? 3 : a.currentGame === "slot" ? 4 : a.currentGame === "flash" || a.currentGame === "fish" ? 5 : -1),
                f = async () => {
                    var o, A;
                    await k(), r.value.popular = [(o = u.allGameList) == null ? void 0 : o.popular.platformList, (A = u.allGameList) == null ? void 0 : A.popular.clicksTopList], v.value = !1
                },
                i = () => {
                    n.push({
                        name: "AllGames",
                        query: {
                            type: a.currentGame
                        }
                    })
                },
                y = C(() => r.value[a.currentGame].length < 1 ? [] : r.value[a.currentGame][0] || []),
                h = C(() => r.value[a.currentGame].length < 1 ? [] : a.isAll ? r.value[a.currentGame][1] || [] : r.value[a.currentGame][1].slice(0, 9) || []),
                b = async (o, A) => {
                    ["chess", "slot"].includes(A) ? (sessionStorage.setItem("slotGamesList", JSON.stringify(r.value[a.currentGame])), sessionStorage.setItem("gameType", JSON.stringify(a.currentGame)), sessionStorage.setItem("clickedItem", JSON.stringify(o)), n.push({
                        name: "AllOnlineGames"
                    })) : d(o)
                };
            return f(), (o, A) => {
                const m = ee("van-skeleton");
                return l(), p("div", {
                    class: E(["gameListGrid__container", {
                        all_container: t.isAll
                    }])
                }, [t.currentGame === "popular" ? (l(), O(m, {
                    key: 0,
                    loading: v.value
                }, {
                    template: $(() => [Nt]),
                    default: $(() => [D(ot, {
                        platformList: y.value,
                        clicksTopList: h.value,
                        onOnItemClick: I(d),
                        isAll: t.isAll
                    }, null, 8, ["platformList", "clicksTopList", "onOnItemClick", "isAll"])]),
                    _: 1
                }, 8, ["loading"])) : G("v-if", !0), _.value === 2 ? (l(), O(m, {
                    key: 1,
                    loading: v.value
                }, {
                    template: $(() => [Ht]),
                    default: $(() => [e("div", Et, [(l(!0), p(x, null, B(r.value[t.currentGame], (L, N) => (l(), O(kt, {
                        key: N,
                        info: L,
                        gameType: t.currentGame,
                        isAll: t.isAll,
                        onClick: W => b(L, t.currentGame)
                    }, null, 8, ["info", "gameType", "isAll", "onClick"]))), 128))])]),
                    _: 1
                }, 8, ["loading"])) : G("v-if", !0), _.value === 4 ? (l(), O(m, {
                    key: 2,
                    loading: v.value
                }, {
                    template: $(() => [xt]),
                    default: $(() => [t.isAll ? G("v-if", !0) : (l(), O(Ie, {
                        key: 0
                    })), s.value ? (l(), O(St, {
                        key: 1,
                        gameData: r.value[t.currentGame],
                        isAll: t.isAll,
                        onHandleOpenGame: b
                    }, null, 8, ["gameData", "isAll"])) : (l(), O(Dt, {
                        key: 2
                    }))]),
                    _: 1
                }, 8, ["loading"])) : G("v-if", !0), _.value === 3 ? (l(), O(m, {
                    key: 3,
                    loading: v.value
                }, {
                    template: $(() => [Bt]),
                    default: $(() => [D(_t, {
                        gameData: r.value[t.currentGame],
                        isAll: t.isAll
                    }, null, 8, ["gameData", "isAll"])]),
                    _: 1
                }, 8, ["loading"])) : G("v-if", !0), G(" 小游戏、捕鱼 "), _.value === 5 ? (l(), O(m, {
                    key: 4,
                    loading: v.value
                }, {
                    template: $(() => [Wt]),
                    default: $(() => [D(ut, {
                        gameData: r.value[t.currentGame],
                        gameType: t.currentGame,
                        isAll: t.isAll,
                        onOnItemClick: I(d)
                    }, null, 8, ["gameData", "gameType", "isAll", "onOnItemClick"])]),
                    _: 1
                }, 8, ["loading"])) : G("v-if", !0), t.isAll ? G("v-if", !0) : (l(), p("button", {
                    key: 5,
                    onClick: i,
                    class: "look_all"
                }, [e("img", {
                    src: I(Ve)("home", "all"),
                    alt: ""
                }, null, 8, qt), re(" " + S(o.$t("viewAll")), 1)]))], 2)
            }
        }
    });
const Ft = H(jt, [
        ["__scopeId", "data-v-df3cc798"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Home/RedHome/GameList/GameListGrid.vue"]
    ]),
    zt = {
        class: "gamesList__container"
    },
    Pt = {
        class: "gamesList__container-title"
    },
    Vt = T({
        __name: "GameList",
        props: {
            gameData: {
                type: Object,
                required: !0
            },
            title: {
                type: String,
                required: !0
            },
            gameType: {
                type: String,
                required: !0
            }
        },
        setup(t) {
            return (a, n) => (l(), p("div", zt, [e("div", Pt, S(a.title), 1), D(Ft, {
                currentGame: a.gameType,
                isAll: !0
            }, null, 8, ["currentGame"])]))
        }
    });
const Xt = H(Vt, [
        ["__scopeId", "data-v-e4c17073"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Home/RedHome/AllGames/GameList.vue"]
    ]),
    Ae = Symbol();
var Se = (t, a) => {
    const n = t.__vccOpts || t;
    for (const [v, s] of a) n[v] = s;
    return n
};
const Mt = T({
        name: "FunTabItem",
        props: {
            title: String,
            name: [String, Number],
            badge: [String, Number]
        },
        setup(t) {
            const a = Be(Ae),
                n = g(),
                v = C(() => (a == null ? void 0 : a.activeValue.value) === t.name ? {
                    color: a == null ? void 0 : a.activeColor.value
                } : {}),
                s = () => {
                    a == null || a.setActiveValue(t.name)
                },
                d = {
                    name: he(t, "name"),
                    el: n
                };
            return J(() => {
                var k;
                (k = a.addItem) == null || k.call(a, d)
            }), We(() => {
                var k;
                (k = a.removeItem) == null || k.call(a, d)
            }), {
                el: n,
                style: v,
                handleClick: s
            }
        }
    }),
    Jt = {
        class: "fun-tab-item__wrap"
    },
    Ut = {
        class: "fun-tab-item__label"
    },
    Kt = {
        key: 0,
        class: "fun-tab-item__badge"
    };

function Yt(t, a, n, v, s, d) {
    return l(), p("div", {
        ref: "el",
        style: M(t.style),
        class: "fun-tab-item",
        onClick: a[0] || (a[0] = (...k) => t.handleClick && t.handleClick(...k))
    }, [e("div", Jt, [te(t.$slots, "icon"), e("div", Ut, [te(t.$slots, "default", {}, () => [re(S(t.title), 1)])]), t.badge ? (l(), p("div", Kt, S(t.badge), 1)) : G("v-if", !0)])], 4)
}
var Qt = Se(Mt, [
    ["render", Yt],
    ["__file", "/Users/scoutyin/Documents/ScoutYin/fun-tab/src/tab-item.vue"]
]);
const ie = window;

function Zt() {
    let t = 0;
    const a = ["webkit", "moz"];
    for (let n = 0; n < a.length && !window.requestAnimationFrame; ++n) window.requestAnimationFrame = ie[a[n] + "RequestAnimationFrame"], window.cancelAnimationFrame = ie[a[n] + "CancelAnimationFrame"] || ie[a[n] + "CancelRequestAnimationFrame"];
    window.requestAnimationFrame || (window.requestAnimationFrame = function(n) {
        const v = Date.now(),
            s = v - t,
            d = Math.max(0, 16.7 - s),
            k = window.setTimeout(function() {
                n(s)
            }, d);
        return t = v + d, k
    }), window.cancelAnimationFrame || (window.cancelAnimationFrame = function(n) {
        clearTimeout(n)
    })
}
const ea = T({
        name: "FunTabs",
        props: {
            modelValue: {
                type: [String, Number],
                default: ""
            },
            lineWidth: {
                type: [Number, String],
                default: 30
            },
            lineHeight: {
                type: Number,
                default: 3
            },
            activeColor: {
                type: String,
                default: "#1677ff"
            },
            additionalX: {
                type: Number,
                default: 50
            },
            reBoundExponent: {
                type: Number,
                default: 10,
                validator(t) {
                    return t > 0
                }
            },
            inertialDuration: {
                type: Number,
                default: 1e3,
                validator(t) {
                    return t > 0
                }
            },
            reBoundingDuration: {
                type: Number,
                default: 360
            }
        },
        emits: ["update:modelValue", "change"],
        setup(t, {
            emit: a,
            expose: n
        }) {
            let v = null;
            const s = [],
                d = g(),
                k = g(),
                u = g(t.modelValue),
                r = g(0),
                _ = g(0),
                f = g(0),
                i = g(0),
                y = g(0),
                h = g(!1),
                b = g(!1),
                o = g(0),
                A = g(0),
                m = g(0),
                L = g(0),
                N = g(0),
                W = g(0),
                P = g(16.7),
                Y = g(0),
                Q = g(0),
                V = g(0),
                ce = g(.001),
                q = g(.001),
                be = C(() => {
                    const c = b.value && !h.value ? t.reBoundingDuration : 0;
                    return {
                        transitionTimingFunction: b.value ? "cubic-bezier(0.25, 0.46, 0.45, 0.94)" : "cubic-bezier(0.1, 0.57, 0.1, 1)",
                        transitionDuration: `${c}ms`,
                        transform: `translate3d(${o.value}px, 0px, 0px)`
                    }
                }),
                we = C(() => ({
                    transition: "all 300ms",
                    width: `${_.value}px`,
                    height: `${t.lineHeight}px`,
                    transform: `translate3d(${r.value}px, 0, 0)`,
                    backgroundColor: t.activeColor
                })),
                ne = C(() => L.value <= A.value);
            ke(() => t.modelValue, c => {
                u.value = c, Z()
            });
            const Z = () => {
                    v || (v = new Promise(c => {
                        qe(() => {
                            ue(), c(), v = null
                        })
                    }))
                },
                Le = c => {
                    u.value = c, a("update:modelValue", c), a("change", c)
                },
                Ce = c => {
                    s.push(c), Z()
                },
                $e = c => {
                    const w = s.findIndex(R => R.name === c.name);
                    w !== -1 && (s.splice(w, 1), Z())
                },
                Te = {
                    activeValue: u,
                    activeColor: he(t, "activeColor"),
                    addItem: Ce,
                    removeItem: $e,
                    setActiveValue: Le
                };
            je(Ae, Te);
            const ue = () => {
                    var c, w;
                    f.value = ((c = d.value) == null ? void 0 : c.offsetWidth) || 0, i.value = ((w = k.value) == null ? void 0 : w.offsetWidth) - f.value, De(), Oe()
                },
                de = () => (b.value = !1, o.value > 0 ? (b.value = !0, o.value = 0) : o.value < -i.value && (b.value = !0, o.value = -i.value), b.value),
                Re = () => {
                    ne.value ? o.value <= 0 && o.value + i.value > 0 || o.value > 0 ? o.value += L.value - m.value : o.value + i.value <= 0 && (o.value += t.additionalX * (L.value - m.value) / (f.value + Math.abs(o.value + i.value))) : o.value >= 0 ? o.value += t.additionalX * (L.value - m.value) / (f.value + o.value) : (o.value <= 0 && o.value + i.value >= 0 || o.value + i.value <= 0) && (o.value += L.value - m.value), m.value = L.value
                },
                ve = () => {
                    if (Q.value = Date.now(), P.value = Q.value - Y.value, ne.value ? o.value <= -i.value ? (q.value *= (t.reBoundExponent + Math.abs(o.value + i.value)) / t.reBoundExponent, y.value = Math.min(y.value - q.value, 0)) : y.value = Math.min(y.value - q.value * P.value, 0) : o.value >= 0 ? (q.value *= (t.reBoundExponent + o.value) / t.reBoundExponent, y.value = Math.max(y.value - q.value, 0)) : y.value = Math.max(y.value - q.value * P.value, 0), o.value += y.value * P.value / 2, Math.abs(y.value) <= ce.value) {
                        de();
                        return
                    }
                    Y.value = Q.value, V.value = requestAnimationFrame(ve)
                },
                me = () => {
                    if (!s.length) return;
                    const c = s.find(w => w.name.value === u.value);
                    return c && c.el.value
                },
                Oe = () => {
                    const c = me();
                    if (!c) return;
                    const w = c.offsetWidth,
                        R = c.offsetLeft,
                        {
                            lineWidth: j
                        } = t;
                    j === "auto" ? _.value = w : j < 1 ? _.value = w * j : _.value = j, r.value = R + (w - _.value) / 2
                },
                De = () => {
                    const c = me();
                    if (!c) return;
                    const w = c.offsetLeft,
                        R = (f.value - c.offsetWidth) / 2;
                    let j = 0;
                    const ge = Math.abs(o.value);
                    w <= ge + R ? j = R - (w + o.value) : j = -(w - ge - R);
                    let X = j + o.value;
                    X > 0 && (X = 0), X < -i.value && (X = -i.value), b.value = !0, o.value = X
                },
                _e = c => {
                    c.stopPropagation(), cancelAnimationFrame(V.value), m.value = c.touches[0].clientX
                },
                fe = c => {
                    i.value <= 0 || (c.preventDefault(), c.stopPropagation(), h.value = !0, N.value = W.value, A.value = m.value, L.value = c.touches[0].clientX, Re(), W.value = c.timeStamp)
                },
                pe = c => {
                    if (h.value = !1, de()) cancelAnimationFrame(V.value);
                    else {
                        let w = c.timeStamp - W.value,
                            R = W.value - N.value;
                        if (R = R > 0 ? R : 8, w > 100) return;
                        y.value = (m.value - A.value) / R, q.value = y.value / t.inertialDuration, Y.value = Date.now(), V.value = requestAnimationFrame(ve)
                    }
                },
                Ne = () => {
                    const c = d.value;
                    c.addEventListener("touchstart", _e, !1), c.addEventListener("touchmove", fe, !1), c.addEventListener("touchend", pe, !1)
                },
                He = () => {
                    const c = d.value;
                    c.removeEventListener("touchstart", _e), c.removeEventListener("touchmove", fe), c.removeEventListener("touchend", pe)
                };
            return J(() => {
                Zt(), Ne(), Z()
            }), Fe(() => {
                He()
            }), n({
                resize: ue
            }), {
                viewAreaRef: d,
                listRef: k,
                activeValue: u,
                lineOffset: r,
                activeLineWidth: _,
                viewAreaWidth: f,
                offsetX: i,
                speed: y,
                touching: h,
                reBounding: b,
                translateX: o,
                startX: A,
                lastX: m,
                currentX: L,
                startMoveTime: N,
                endMoveTime: W,
                frameTime: P,
                frameStartTime: Y,
                frameEndTime: Q,
                inertiaFrame: V,
                zeroSpeed: ce,
                acceleration: q,
                listStyle: be,
                activeBarStyle: we,
                isMoveLeft: ne
            }
        }
    }),
    ta = {
        ref: "viewAreaRef",
        class: "fun-tabs"
    };

function aa(t, a, n, v, s, d) {
    return l(), p("div", ta, [e("div", {
        ref: "listRef",
        style: M(t.listStyle),
        class: "fun-tabs__tab-list"
    }, [te(t.$slots, "default"), e("div", {
        style: M(t.activeBarStyle),
        class: "fun-tabs__active-line"
    }, null, 4)], 4)], 512)
}
var na = Se(ea, [
    ["render", aa],
    ["__file", "/Users/scoutyin/Documents/ScoutYin/fun-tab/src/tabs.vue"]
]);
const sa = T({
        __name: "NavBar",
        props: {
            list: {
                type: Array,
                required: !0
            },
            tabClassName: {
                type: String,
                required: !0
            },
            active: {
                type: Number,
                required: !0,
                default: 0
            },
            tabItemClassName: {
                type: String,
                required: !1
            }
        },
        emits: ["update:active", "onClickTab"],
        setup(t, {
            expose: a,
            emit: n
        }) {
            const v = t,
                s = g(),
                d = g(0),
                k = (u, r) => {
                    n("update:active", d.value), n("onClickTab", {
                        item: u,
                        index: r
                    })
                };
            return ke(() => v.active, u => {
                d.value = u
            }), a({
                funtabRef: s
            }), (u, r) => (l(), O(I(na), {
                modelValue: d.value,
                "onUpdate:modelValue": r[0] || (r[0] = _ => d.value = _),
                class: E(u.tabClassName),
                lineWidth: "0",
                ref_key: "funtabRef",
                ref: s
            }, {
                default: $(() => [(l(!0), p(x, null, B(u.list, (_, f) => F((l(), O(I(Qt), {
                    name: f,
                    key: f,
                    class: E([u.tabItemClassName, {
                        activeClassName: u.active === f
                    }]),
                    onClick: i => k(_, f)
                }, {
                    default: $(() => [te(u.$slots, "default", {
                        item: _,
                        index: f
                    })]),
                    _: 2
                }, 1032, ["name", "class", "onClick"])), [
                    [ze, _.isShow !== void 0 ? _.isShow : !0]
                ])), 128))]),
                _: 3
            }, 8, ["modelValue", "class"]))
        }
    }),
    la = H(sa, [
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/FunTab/NavBar.vue"]
    ]),
    ia = {
        class: "allGames__container"
    },
    oa = T({
        __name: "index",
        setup(t) {
            const {
                homeState: a,
                getGameType: n,
                getAllGame: v
            } = U(), s = g(0), d = g(null), k = g(), u = ae(), {
                t: r
            } = oe(), _ = g([]), f = g({});

            function i() {
                u.go(-1)
            }
            const y = C(() => _.value[s.value]);
            J(() => {
                h()
            }), Pe(() => {
                h()
            });
            const h = async () => {
                var o, A;
                !a.gameTypeList.length && await n(), !a.allGameList && await v(), _.value = [], a.gameTypeList.forEach(m => {
                    m.categoryCode === "BigAward" || m.state !== 1 || _.value.push({
                        isShow: m.state === 1,
                        title: r("code" + m.typeNameCode),
                        img: m.categoryImg,
                        key: m.categoryCode.toLocaleLowerCase()
                    })
                }), f.value = a.allGameList || {}, f.value.popular = [(o = f.value) == null ? void 0 : o.popular.platformList, (A = f.value) == null ? void 0 : A.popular.clicksTopList];
                const b = u.currentRoute.value.query.type || "";
                s.value = _.value.findIndex(m => m.key + "" === b) || 0
            };
            return (b, o) => {
                const A = ee("NavBar"),
                    m = ee("van-sticky"),
                    L = z("lazy");
                return l(), p("div", ia, [D(A, {
                    title: b.$t("all"),
                    "left-arrow": "",
                    onClickLeft: i
                }, null, 8, ["title"]), D(m, {
                    class: "alGames__container-sticky"
                }, {
                    default: $(() => [D(la, {
                        list: _.value,
                        active: s.value,
                        "onUpdate:active": o[0] || (o[0] = N => s.value = N),
                        tabClassName: "tabs",
                        activeClassName: "tab_active",
                        ref_key: "tabRefs",
                        ref: k
                    }, {
                        default: $(({
                            item: N,
                            index: W
                        }) => [N.isShow ? (l(), p("div", {
                            key: 0,
                            class: E(["tab_item", {
                                tab_active: W === s.value
                            }])
                        }, [F(e("img", null, null, 512), [
                            [L, N.img]
                        ]), e("span", null, S(N.title), 1)], 2)) : G("v-if", !0)]),
                        _: 1
                    }, 8, ["list", "active"])]),
                    _: 1
                }), e("div", {
                    class: "allGames__container-list",
                    ref_key: "allGamesContainer",
                    ref: d
                }, [_.value.length > 0 ? (l(), O(Xt, {
                    key: 0,
                    gameType: y.value.key,
                    title: y.value.title,
                    gameData: f.value[y.value.key]
                }, null, 8, ["gameType", "title", "gameData"])) : G("v-if", !0)], 512)])
            }
        }
    });
const ra = H(oa, [
        ["__scopeId", "data-v-0a9bf0c5"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/home/AllGames/index.vue"]
    ]),
    da = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: ra
    }, Symbol.toStringTag, {
        value: "Module"
    }));
export {
    na as F, la as N, Qt as a, da as i
};