import {
    H as ne,
    T as te,
    r,
    D as ve,
    I as G,
    az as ge,
    J as _,
    aw as b,
    ax as S,
    R as i,
    K as e,
    Q as a,
    P as n,
    ao as _e,
    an as T,
    au as Q,
    aB as we,
    aC as ye,
    O as u,
    aE as Ce,
    A as ie,
    a8 as Se,
    C as pe,
    at as be,
    aA as fe,
    M as Ne,
    G as ee,
    v as A,
    B as ke,
    q as Te
} from "./common.modules-6e40a8be.js";
import {
    a as Be,
    E as Ee,
    b as Ie,
    v as Y,
    c as Z,
    P as de,
    d as Ve,
    V as Me
} from "./page-login-index.vue_vue_type_script_setup_true_lang.ts-d719aba0.js";
import {
    G as le,
    a4 as Ue,
    A as j,
    cc as xe,
    b as ae,
    cd as Le,
    L as he,
    _ as oe,
    a3 as re,
    bZ as De,
    ce as Re,
    g as ue,
    J as Ae,
    c as se,
    bG as je,
    cf as Oe,
    bH as Ge,
    bC as X,
    cg as Fe,
    ch as ze,
    bY as $e,
    ci as qe,
    cj as We,
    ck as He,
    cl as Je,
    bB as Ke
} from "./page-activity-ActivityDetail-dd640e64.js";
import {
    D as Qe
} from "./page-main-GoogleVerify-572483a5.js";
import {
    D as Ye
} from "./page-activity-Championship-a8f79f5a.js";
import {
    D as Pe
} from "./page-home-other-2f7421a4.js";
const ce = x => (we("data-v-5bd44e74"), x = x(), ye(), x),
    Ze = {
        class: "userInfo__container-content"
    },
    Xe = {
        class: "userInfo__container-content-wrapper"
    },
    en = ["src"],
    nn = {
        class: "userInfo__container-content__name"
    },
    tn = {
        class: "userInfo__container-content-nickname"
    },
    on = ["src"],
    an = {
        class: "userInfo__container-content-uid"
    },
    sn = ce(() => e("span", null, "UID", -1)),
    ln = ce(() => e("span", null, "|", -1)),
    rn = {
        class: "userInfo__container-content-logintime"
    },
    cn = {
        class: "userInfo__container-content-logintime"
    },
    dn = ce(() => e("span", null, " ", -1)),
    un = [dn],
    vn = {
        class: "userInfo__container-setting-center"
    },
    mn = {
        class: "userInfo__container-content__avatar"
    },
    _n = ["data-img"],
    pn = {
        class: "userInfo__container-setting-center-content"
    },
    fn = ce(() => e("h5", null, "UID", -1)),
    hn = {
        class: "info-dialog-content-title"
    },
    gn = ["placeholder"],
    wn = ne({
        __name: "index",
        props: {
            userInfo: {
                type: null,
                required: !0
            }
        },
        setup(x) {
            const o = x,
                B = le(),
                c = B.getUserInfo,
                {
                    setLoading: O
                } = Ue(),
                t = te(),
                s = r(!1),
                w = r(!1);

            function V(p) {
                s.value = p
            }

            function k(p) {
                t.push({
                    name: "Avatar"
                })
            }
            ve(() => {
                t.currentRoute.value.name === "SettingCenter" ? w.value = !0 : (w.value = !1, m())
            });
            const v = r(!1),
                h = r();
            async function m() {
                O(!0);
                const p = await j(xe());
                p && (h.value = p.data), O(!1)
            }
            async function N() {
                if (o.userInfo.nickName.trim() === "") return v.value = !0, s.value = !0, !1;
                if (o.userInfo.nickName.trim().length > 12) return v.value = !0, s.value = !0, !1;
                v.value = !1, s.value = !1, await j(Le({
                    nikeName: o.userInfo.nickName
                })) && B.setUserInfo({ ...o.userInfo
                })
            }

            function $() {
                t.go(-1)
            }
            const L = (p, l) => {
                    p = ae("images", "avatar1");
                    let P = document.querySelector(`.${l}`);
                    P.src = p
                },
                M = r(ae("main/Avatar", o.userInfo.userPhoto));
            return (p, l) => {
                var F, z;
                const P = G("NavBar"),
                    g = G("svg-icon"),
                    U = G("van-icon"),
                    d = ge("lazy");
                return u(), _("div", {
                    class: _e(["userInfo__container", {
                        "setting-page-container": w.value
                    }])
                }, [b(i(P, {
                    title: p.$t("settingCenter"),
                    class: "main",
                    placeholder: !1,
                    "left-arrow": "",
                    onClickLeft: $
                }, null, 8, ["title"]), [
                    [S, w.value]
                ]), b(e("div", Ze, [e("div", Xe, [e("div", {
                    class: "userInfo__container-content__avatar",
                    onClick: l[1] || (l[1] = y => k())
                }, [e("img", {
                    src: M.value,
                    class: "userAvatar",
                    onError: l[0] || (l[0] = y => L(M.value, "userAvatar"))
                }, null, 40, en)]), e("div", nn, [e("div", tn, [e("h3", null, a((F = n(c).nickName) == null ? void 0 : F.toUpperCase()), 1), e("div", {
                    class: _e(["n" + ((z = h.value) == null ? void 0 : z.vipLevel)])
                }, null, 2), b(e("img", {
                    class: "editPencil",
                    onClick: l[2] || (l[2] = y => V(!0)),
                    src: n(ae)("main", "editPencil")
                }, null, 8, on), [
                    [S, w.value]
                ])]), e("div", an, [sn, ln, e("span", null, a(n(c).userId), 1), i(g, {
                    onClick: l[3] || (l[3] = y => n(he)(n(c).userId.toString())),
                    name: "copy"
                })]), b(e("div", rn, [e("span", null, a(p.$t("lastLoginTime")) + " ", 1), b(e("span", null, a(n(c).userLoginDate), 513), [
                    [S, n(c).userLoginDate]
                ])], 512), [
                    [S, !w.value]
                ]), b(e("div", cn, un, 512), [
                    [S, w.value]
                ])])]), T(` <div v-show="!isSettingPage" class="userInfo__container-content-right">
				<img v-lazy="getIcons('main', 'myCoin')" alt="" />
				<span>我的金币</span>
			</div> `), b(e("div", {
                    class: "userInfo__container-content-right",
                    onClick: l[4] || (l[4] = y => k())
                }, [e("h5", null, a(p.$t("changeAvatar")), 1)], 512), [
                    [S, w.value]
                ])], 512), [
                    [S, !w.value]
                ]), b(e("div", vn, [e("div", {
                    class: "userInfo__container-setting-center-header",
                    onClick: l[6] || (l[6] = y => k())
                }, [e("div", mn, [b(e("img", {
                    "data-img": n(ae)("images", "avatar1")
                }, null, 8, _n), [
                    [d, M.value]
                ])]), e("div", {
                    class: "userInfo__container-setting-center-header-edit",
                    onClick: l[5] || (l[5] = y => k())
                }, [e("span", null, a(p.$t("changeAvatar")), 1), i(U, {
                    name: "arrow",
                    color: "#888"
                })])]), e("div", {
                    class: "userInfo__container-setting-center-content ar-1px-b",
                    onClick: l[9] || (l[9] = y => V(!0))
                }, [e("h5", null, a(p.$t("nickName")), 1), e("div", {
                    onClick: l[8] || (l[8] = y => V(!0))
                }, [e("span", null, a(n(c).nickName), 1), i(U, {
                    name: "arrow",
                    color: "#888",
                    onClick: l[7] || (l[7] = y => V(!0))
                })])]), e("div", pn, [fn, e("div", null, [e("span", null, a(n(c).userId), 1), i(g, {
                    name: "copy",
                    onClick: l[10] || (l[10] = y => n(he)(n(c).userId.toString()))
                })])])], 512), [
                    [S, w.value]
                ]), i(Qe, {
                    show: s.value,
                    "onUpdate:show": l[12] || (l[12] = y => s.value = y),
                    onConfirm: N,
                    title: p.$t("editNickname")
                }, {
                    content: Q(() => [e("div", hn, [i(g, {
                        name: "dialogNickname"
                    }), e("span", null, a(p.$t("nickName")), 1)]), b(e("input", {
                        type: "text",
                        "auto-complete": "new-password",
                        autocomplete: "off",
                        name: "username",
                        "onUpdate:modelValue": l[11] || (l[11] = y => n(c).nickName = y),
                        placeholder: p.$t("tipEnterNickname")
                    }, null, 8, gn), [
                        [Ce, n(c).nickName]
                    ]), b(e("h4", null, a(p.$t("tipDoNotEnterUnvalideNickname")), 513), [
                        [S, v.value]
                    ])]),
                    _: 1
                }, 8, ["show", "title"])], 2)
            }
        }
    });
const yn = oe(wn, [
        ["__scopeId", "data-v-5bd44e74"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Main/UserInformation/index.vue"]
    ]),
    bn = x => (we("data-v-6af1b9df"), x = x(), ye(), x),
    kn = {
        class: "content setting-wrapper"
    },
    $n = {
        class: "setting-items-wrapper"
    },
    Pn = {
        class: "content-sub_title"
    },
    Cn = {
        class: "phone_container"
    },
    Sn = {
        class: "phone_container-item-left"
    },
    Nn = {
        class: "icon"
    },
    Tn = {
        class: "phone_container-item-right"
    },
    Bn = {
        class: "setting_container"
    },
    En = {
        key: 0,
        class: "phone_container-item-left"
    },
    In = ["src"],
    Vn = {
        key: 1,
        class: "phone_container-item-left"
    },
    Mn = ["src"],
    Un = {
        key: 2,
        class: "phone_container-item-right"
    },
    xn = {
        key: 3,
        class: "phone_container-item-right"
    },
    Ln = {
        key: 0,
        class: "phoneright"
    },
    Dn = {
        key: 1,
        class: "phoneright"
    },
    Rn = {
        key: 0,
        class: "phone_container-item-left"
    },
    An = {
        class: "icon email"
    },
    jn = {
        key: 1,
        class: "phone_container-item-left"
    },
    On = {
        class: "icon email"
    },
    Gn = {
        key: 2,
        class: "phone_container-item-right"
    },
    Fn = {
        key: 0,
        class: "emailright"
    },
    zn = {
        key: 1,
        class: "emailright"
    },
    qn = {
        key: 3,
        class: "phone_container-item-right"
    },
    Wn = {
        class: "icon"
    },
    Hn = {
        key: 0,
        class: "green"
    },
    Jn = {
        key: 1
    },
    Kn = {
        class: "setting_container_item"
    },
    Qn = {
        class: "icon"
    },
    Yn = bn(() => e("h5", null, "1.0.9", -1)),
    Zn = ["src"],
    Xn = {
        class: "setting-records-modal"
    },
    et = {
        class: "idlockTip"
    },
    nt = ne({
        __name: "index",
        setup(x) {
            const {
                t: o
            } = ie(), B = Se(Re, 500), c = te(), O = re(), t = le();
            O.getUserInfo({
                signature: t.token
            });
            const s = t.getUserInfo,
                w = r(!1);

            function V() {
                localStorage.setItem("toPath", "ResetPassword"), c.push({
                    name: "SettingCenter-LoginPassword"
                })
            }
            const k = pe(() => {
                    var P;
                    return (P = s == null ? void 0 : s.verifyMethods) == null ? void 0 : P.email
                }),
                v = pe(() => {
                    var P;
                    return (P = s == null ? void 0 : s.verifyMethods) == null ? void 0 : P.mobile
                }),
                h = !!s.googleVerify,
                m = r(!1),
                N = () => {
                    s.googleVerify === 1 ? m.value = !0 : c.push({
                        name: "GoogleVerify"
                    })
                },
                $ = P => {
                    L(P)
                },
                L = async P => {
                    var U, d;
                    const g = await j(De({
                        verifyCode: P,
                        verifyType: 3
                    }));
                    (U = g == null ? void 0 : g.data) != null && U.secret && c.push({
                        name: "GoogleVerify-BindGoogle",
                        query: {
                            secret: (d = g.data) == null ? void 0 : d.secret,
                            type: 1
                        }
                    })
                },
                M = r(!1),
                p = () => {
                    M.value = !0
                },
                l = async () => {
                    (await j(Oe())).code == 0 && (M.value = !1, ee(o("delete") + o("success")))
                };
            return (P, g) => {
                var y, J, K, q, W, H, E, I, C, f;
                const U = G("svg-icon"),
                    d = G("van-icon"),
                    F = G("van-button"),
                    z = ge("haspermission");
                return u(), _(Ne, null, [i(yn, {
                    userInfo: n(s)
                }, null, 8, ["userInfo"]), e("div", kn, [e("div", $n, [e("div", Pn, [e("div", null, a(n(o)("securityInfo")), 1)]), e("div", Cn, [e("div", {
                    class: "phone_container-item",
                    onClick: V
                }, [e("div", Sn, [e("figure", Nn, [i(U, {
                    name: "editIcon"
                })]), e("span", null, a(n(o)("loginPSW")), 1)]), e("div", Tn, [e("span", null, a(n(o)("edit")), 1), i(d, {
                    name: "arrow",
                    color: "#888"
                })])])]), e("div", Bn, [((y = n(s)) == null ? void 0 : y.regType) == 2 ? (u(), _("div", {
                    key: 0,
                    class: "phone_container-item setting_container_item ar-1px-b",
                    onClick: g[0] || (g[0] = D => n(c).push({
                        name: "SettingCenter-UpdatePhone"
                    }))
                }, [v.value == "" ? (u(), _("div", En, [e("img", {
                    src: n(ue)("main", "editPhoneIcon")
                }, null, 8, In), e("span", null, a(n(o)("bindPhone")), 1)])) : T("v-if", !0), v.value != "" ? (u(), _("div", Vn, [e("img", {
                    src: n(ue)("main", "editPhoneIcon")
                }, null, 8, Mn), e("span", null, a(n(o)("changephone")), 1)])) : T("v-if", !0), v.value != "" ? (u(), _("div", Un, [e("span", null, a(n(Ae)((K = (J = n(s)) == null ? void 0 : J.verifyMethods) == null ? void 0 : K.mobile)), 1), i(d, {
                    name: "arrow",
                    color: "#888"
                })])) : T("v-if", !0), v.value == "" ? (u(), _("div", xn, [((q = n(s)) == null ? void 0 : q.bindReward) > 0 ? (u(), _("div", Ln, [e("div", null, a(n(o)("award")), 1), e("div", null, a(n(se)((W = n(s)) == null ? void 0 : W.bindReward)), 1)])) : (u(), _("div", Dn, [e("div", null, a(n(o)("tobind")), 1)])), i(d, {
                    name: "arrow",
                    color: "#888"
                })])) : T("v-if", !0)])) : T("v-if", !0), ((H = n(s)) == null ? void 0 : H.regType) == 1 ? (u(), _("div", {
                    key: 1,
                    class: "phone_container-item setting_container_item",
                    onClick: g[1] || (g[1] = D => n(c).push({
                        name: "SettingCenter-BindEmail"
                    }))
                }, [k.value == "" ? (u(), _("div", Rn, [e("figure", An, [i(U, {
                    name: "messageIcon"
                })]), e("span", null, a(n(o)("bindEmail")), 1)])) : T("v-if", !0), k.value != "" ? (u(), _("div", jn, [e("figure", On, [i(U, {
                    name: "email"
                })]), e("span", null, a(n(o)("email")), 1)])) : T("v-if", !0), k.value == "" ? (u(), _("div", Gn, [((E = n(s)) == null ? void 0 : E.bindReward) > 0 ? (u(), _("div", Fn, [e("div", null, a(n(o)("award")), 1), e("div", null, a(n(se)((I = n(s)) == null ? void 0 : I.bindReward)), 1)])) : (u(), _("div", zn, [e("div", null, a(n(o)("tobind")), 1)])), i(d, {
                    name: "arrow",
                    color: "#888"
                })])) : T("v-if", !0), k.value != "" ? (u(), _("div", qn, [e("span", null, a(n(je)((f = (C = n(s)) == null ? void 0 : C.verifyMethods) == null ? void 0 : f.email)), 1), i(d, {
                    name: "arrow",
                    color: "#888"
                })])) : T("v-if", !0)])) : T("v-if", !0), b(e("div", {
                    class: "setting_container_item",
                    onClick: N
                }, [e("div", null, [e("figure", Wn, [i(U, {
                    name: "googleIcon"
                })]), e("span", null, a(n(o)("googleVerify")), 1)]), e("div", null, [n(h) ? (u(), _("span", Hn, a(n(o)("turnedOn")), 1)) : (u(), _("span", Jn, a(n(o)("unopened")), 1)), i(d, {
                    name: "arrow",
                    color: "#888"
                })])], 512), [
                    [S, n(s).isGoogle === "1"]
                ]), e("div", Kn, [e("div", null, [e("figure", Qn, [i(U, {
                    name: "versionUpdateIcon"
                })]), e("span", null, a(n(o)("updateNewVersion")), 1)]), e("div", null, [Yn, i(d, {
                    name: "arrow",
                    color: "var(--text_color_L2)"
                })])])]), w.value ? (u(), be(F, {
                    key: 0,
                    class: "cg-default",
                    block: "",
                    round: "",
                    size: "large",
                    color: "var(--main_gradient-color2)",
                    onClick: n(B)
                }, {
                    icon: Q(() => [e("img", {
                        src: n(ue)("main", "clear")
                    }, null, 8, Zn)]),
                    default: Q(() => [fe(" " + a(n(o)("clearcache")), 1)]),
                    _: 1
                }, 8, ["onClick"])) : T("v-if", !0)])]), b((u(), _("div", {
                    class: "delAllRq",
                    onClick: p
                }, [fe(a(n(o)("delAllBtn")), 1)])), [
                    [z, 19]
                ]), T(" 验证弹窗 "), i(Be, {
                    showPopup: m.value,
                    onOnConfirm: $,
                    onOnBack: g[2] || (g[2] = D => m.value = !1)
                }, null, 8, ["showPopup"]), e("div", Xn, [i(Ye, {
                    show: M.value,
                    "onUpdate:show": g[4] || (g[4] = D => M.value = D),
                    "show-cancel-btn": !0,
                    title: n(o)("delAllTip1")
                }, {
                    content: Q(() => [e("div", et, a(n(o)("delAllTip2")), 1)]),
                    footer: Q(() => [e("div", {
                        class: "dialogBtn",
                        onClick: l
                    }, a(n(o)("confirmDelete")), 1), e("div", {
                        class: "dialogBtn",
                        onClick: g[3] || (g[3] = D => M.value = !1)
                    }, a(n(o)("cancel")), 1)]),
                    _: 1
                }, 8, ["show", "title"])])], 64)
            }
        }
    });
const tt = oe(nt, [
        ["__scopeId", "data-v-6af1b9df"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/main/SettingCenter/index.vue"]
    ]),
    Ut = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: tt
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    ot = {
        class: "bind-container"
    },
    at = {
        class: "email-container"
    },
    st = {
        class: "updateP-container-tips"
    },
    it = {
        class: "bind-button"
    },
    lt = {
        key: 0,
        class: "Laundry-Con"
    },
    rt = {
        class: "Laundry-Con_tip"
    },
    ct = {
        class: "reward"
    },
    dt = {
        class: "money"
    },
    ut = ne({
        __name: "index",
        setup(x) {
            var y, J, K, q, W, H;
            const {
                t: o
            } = ie(), B = te(), c = re(), t = le().getUserInfo, s = r("bindemail"), w = r(!0), V = r(!1), k = r(!1), v = r("");
            v.value = ((y = t == null ? void 0 : t.verifyMethods) == null ? void 0 : y.email) != "" ? "updateEmail" : "bindEmail";
            const h = r("");
            h.value = ((J = t == null ? void 0 : t.verifyMethods) == null ? void 0 : J.email) != "" ? o("safetyVerification") : o("bindEmail");
            const m = {
                    email: ""
                },
                N = r("");
            m.email = (K = t == null ? void 0 : t.verifyMethods) == null ? void 0 : K.email;
            const $ = r(!1);
            $.value = ((q = t == null ? void 0 : t.verifyMethods) == null ? void 0 : q.email) == "";
            const L = r(!0);
            L.value = ((W = t == null ? void 0 : t.verifyMethods) == null ? void 0 : W.email) != "";
            const M = r(!1);
            M.value = ((H = t == null ? void 0 : t.verifyMethods) == null ? void 0 : H.email) == "";
            const p = r("public"),
                l = r("succeed"),
                P = () => {
                    B.go(-1)
                },
                g = E => {
                    m.email = E
                },
                U = async () => {
                    var I;
                    if (v.value == "bindEmail") {
                        if (!Y.email1.test(m.email)) return c.setCountEmailDown(0), A({
                            message: o(Z.email),
                            wordBreak: "break-word"
                        })
                    } else if (!Y.email1.test((I = t == null ? void 0 : t.verifyMethods) == null ? void 0 : I.email)) return c.setCountEmailDown(0), A({
                        message: o(Z.email),
                        wordBreak: "break-word"
                    });
                    await j(Ge({
                        email: m.email,
                        emailType: $.value ? X.bindEmailMmobile : X.resetEmailMmobile
                    })) ? ee(o("sendSuccess")) : c.setCountEmailDown(0)
                },
                d = async () => {
                    if (!Y.email1.test(m.email)) return A({
                        message: o(Z.email),
                        wordBreak: "break-word"
                    });
                    if (!N.value.trim()) return A({
                        message: o("noVerifyCodeFound"),
                        wordBreak: "break-word"
                    });
                    await j(Fe({
                        email: m.email,
                        code: N.value,
                        type: X.resetEmailMmobile
                    })) && (v.value = "bindEmail", h.value = o("bindEmail"), L.value = !1, V.value = !1, $.value = !0, w.value = !1, M.value = !0, N.value = "", m.email = "", c.setCountEmailDown(0)), V.value = !1
                },
                F = async () => {
                    var I;
                    if (!Y.email1.test(m.email)) return A({
                        message: o(Z.email),
                        wordBreak: "break-word"
                    });
                    if (!N.value.trim()) return A({
                        message: o("noVerifyCodeFound"),
                        wordBreak: "break-word"
                    });
                    await j(ze({
                        email: m.email,
                        emailvCode: N.value
                    })) && (((I = t == null ? void 0 : t.verifyMethods) == null ? void 0 : I.email) != "" ? (ee(o("rpdsucceed")), B.push({
                        name: "main"
                    })) : k.value = !0)
                },
                z = () => {
                    B.push({
                        name: "main"
                    }), k.value = !1
                };
            return ve(() => {
                c.setCountEmailDown(0)
            }), (E, I) => {
                const C = G("NavBar");
                return u(), _("div", ot, [i(C, {
                    title: h.value,
                    class: "white",
                    "left-arrow": "",
                    onClickLeft: P
                }, null, 8, ["title"]), e("div", at, [b(e("div", null, [i(Ee, {
                    ref: "email",
                    type: s.value,
                    email: m.email,
                    onChangeN: g
                }, null, 8, ["type", "email"])], 512), [
                    [S, $.value]
                ]), i(Ie, {
                    value: N.value,
                    "onUpdate:value": I[0] || (I[0] = f => N.value = f),
                    isShowVerifyT: w.value,
                    typeP: v.value,
                    sendFunc: U,
                    email: m.email
                }, null, 8, ["value", "isShowVerifyT", "typeP", "email"]), b(e("div", st, [e("span", null, a(E.$t("tipVerifyCodeRequired")), 1)], 512), [
                    [S, V.value]
                ]), e("div", it, [b(e("button", {
                    onClick: d
                }, a(E.$t("nextStep")), 513), [
                    [S, L.value]
                ]), b(e("button", {
                    onClick: F
                }, a(E.$t("toBind")), 513), [
                    [S, M.value]
                ])])]), i(Pe, {
                    show: k.value,
                    "onUpdate:show": I[1] || (I[1] = f => k.value = f),
                    onConfirm: z,
                    "show-cancel-btn": !1,
                    confirmText: "confirm",
                    pathname: p.value,
                    picname: l.value,
                    title: E.$t("bindsuccess")
                }, {
                    content: Q(() => {
                        var f, D;
                        return [((f = n(t)) == null ? void 0 : f.bindReward) > 0 ? (u(), _("div", lt, [e("div", rt, [e("div", ct, a(E.$t("award")), 1), e("div", dt, a(n(se)((D = n(t)) == null ? void 0 : D.bindReward)), 1)])])) : T("v-if", !0)]
                    }),
                    _: 1
                }, 8, ["show", "pathname", "picname", "title"])])
            }
        }
    });
const vt = oe(ut, [
        ["__scopeId", "data-v-eca8202a"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/main/SettingCenter/BindEmail/index.vue"]
    ]),
    xt = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: vt
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    mt = {
        class: "LoginP-container"
    },
    _t = {
        class: "LoginP-container-form"
    },
    pt = {
        class: "LoginP-container-tips"
    },
    ft = {
        class: "LoginP-container-button"
    },
    ht = ne({
        __name: "index",
        setup(x) {
            let o = ke({
                oldPwd: "",
                newPwd: "",
                confirmNewPwd: ""
            });
            const B = re();
            B.getRegisterState();
            const {
                t: c
            } = ie(), O = r(!1), t = te();
            async function s() {
                if (!Y.passReg3.test(o.newPwd)) return A({
                    message: c(Z.passReg2),
                    wordBreak: "break-word"
                });
                if (o.newPwd !== o.confirmNewPwd) {
                    O.value = !0;
                    return
                } else O.value = !1;
                await j(qe(o)) && (Te(c("rpdsucceed")), localStorage.clear(), t.push("/login"))
            }

            function w() {
                t.push({
                    name: "rpwd"
                })
            }
            const {
                isSmSForgetPasswordState: V,
                registerState: k
            } = $e();
            return k(), (v, h) => {
                const m = G("NavBar"),
                    N = G("van-icon");
                return u(), _("div", mt, [i(m, {
                    title: v.$t("titleEditPsw"),
                    class: "white",
                    "left-arrow": "",
                    onClickLeft: h[0] || (h[0] = $ => n(t).go(-1))
                }, null, 8, ["title"]), e("div", _t, [i(de, {
                    value: n(o).oldPwd,
                    "onUpdate:value": h[1] || (h[1] = $ => n(o).oldPwd = $),
                    label: v.$t("oldPSW"),
                    maxlength: 32
                }, null, 8, ["value", "label"]), i(de, {
                    value: n(o).newPwd,
                    "onUpdate:value": h[2] || (h[2] = $ => n(o).newPwd = $),
                    label: v.$t("newPSW")
                }, null, 8, ["value", "label"]), i(de, {
                    class: "mgb48",
                    value: n(o).confirmNewPwd,
                    "onUpdate:value": h[3] || (h[3] = $ => n(o).confirmNewPwd = $),
                    label: v.$t("confirmPSW")
                }, null, 8, ["value", "label"]), b(e("div", pt, [e("span", null, a(v.$t("tipUnmatchPsw")), 1)], 512), [
                    [S, O.value]
                ]), T(`
				功能暂时不可用且跳转 重置密码页有bug
			`), n(B).isOpenForgetPasswordEmailState || n(B).isOpenForgetPasswordSMSState ? (u(), _("div", {
                    key: 0,
                    class: "LoginP-container-remember",
                    onClick: w
                }, [e("span", null, a(v.$t("forgotOldPSW")), 1), i(N, {
                    name: "arrow",
                    color: "var(--text_color_L2)"
                })])) : (u(), _("div", {
                    key: 1,
                    class: "LoginP-container-remember",
                    onClick: h[4] || (h[4] = $ => n(t).push({
                        name: "CustomerService"
                    }))
                }, [e("span", null, a(v.$t("contactServicer")), 1), i(N, {
                    name: "arrow",
                    color: "var(--text_color_L2)"
                })])), e("div", ft, [e("button", {
                    onClick: s
                }, a(v.$t("saveChanges")), 1)])])])
            }
        }
    });
const gt = oe(ht, [
        ["__scopeId", "data-v-5beab1ae"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/main/SettingCenter/LoginPassword/index.vue"]
    ]),
    Lt = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: gt
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    wt = {
        class: "updateP-container"
    },
    yt = {
        class: "updateP-container-tips"
    },
    bt = {
        class: "updateP-container-button"
    },
    kt = {
        key: 0,
        class: "Laundry-Con"
    },
    $t = {
        class: "Laundry-Con_tip"
    },
    Pt = {
        class: "reward"
    },
    Ct = {
        class: "money"
    },
    St = ne({
        __name: "index",
        setup(x) {
            var q, W, H, E, I;
            const {
                t: o
            } = ie(), B = te(), c = re(), t = le().getUserInfo, s = r(!1);
            s.value = ((q = t == null ? void 0 : t.verifyMethods) == null ? void 0 : q.mobile) == "";
            const w = r(!1),
                V = r(!1);
            V.value = ((W = t == null ? void 0 : t.verifyMethods) == null ? void 0 : W.mobile) != "";
            const k = r(!1);
            k.value = ((H = t == null ? void 0 : t.verifyMethods) == null ? void 0 : H.mobile) == "";
            const v = r(!0),
                h = r(!1),
                m = r(""),
                N = r(!1),
                $ = r("");
            $.value = ((E = t == null ? void 0 : t.verifyMethods) == null ? void 0 : E.mobile) != "" ? o("safetyVerification") : o("bindPhone");
            const L = r("");
            L.value = ((I = t == null ? void 0 : t.verifyMethods) == null ? void 0 : I.mobile) != "" ? "updatePhone" : "bindPhone";
            const M = r("public"),
                p = r("succeed"),
                l = () => {
                    B.go(-1)
                },
                {
                    isShowSMS: P,
                    registerState: g
                } = $e();
            g();
            async function U() {
                var f;
                if (!m.value.trim()) return A({
                    message: o("noVerifyCodeFound"),
                    wordBreak: "break-word"
                });
                await j(We({
                    userName: ((f = t == null ? void 0 : t.verifyMethods) == null ? void 0 : f.mobile) || localStorage.getItem("numberType") + localStorage.getItem("number"),
                    smsvCode: m.value
                })) && ($.value = o("bindPhone"), L.value = "bindPhone", V.value = !1, h.value = !1, s.value = !0, v.value = !1, k.value = !0, m.value = "", d.PhoneNumber = "", c.setCountDown(0)), h.value = !1
            }
            const d = ke({
                PhoneNumber: "",
                numberType: localStorage.getItem("numberType")
            });
            async function F() {
                var f;
                if (!m.value.trim()) return A({
                    message: o("noVerifyCodeFound"),
                    wordBreak: "break-word"
                });
                if (!He(d.numberType, d.PhoneNumber.trim().length)) return A({
                    message: o("wrongTel"),
                    wordBreak: "break-word"
                });
                await j(Je({
                    phone: d.numberType + d.PhoneNumber,
                    smsvCode: m.value
                })) && (((f = t == null ? void 0 : t.verifyMethods) == null ? void 0 : f.mobile) != "" ? (ee(o("rpdsucceed")), B.push({
                    name: "main"
                })) : w.value = !0)
            }
            const z = C => {
                    d.numberType = C
                },
                y = C => {
                    d.PhoneNumber = C
                },
                J = async () => {
                    var R;
                    let C = s.value ? d.numberType.replace("+", "") + d.PhoneNumber : (R = t == null ? void 0 : t.verifyMethods) == null ? void 0 : R.mobile;
                    const f = C.length;
                    if (f < 10 || f > 14) return A({
                        message: o("wrongTel"),
                        wordBreak: "break-word"
                    });
                    if (await j(Ke({
                            phone: C,
                            codeType: s.value ? X.bindEmailMmobile : X.resetEmailMmobile
                        }))) ee(o("sendSuccess"));
                    else return -1
                },
                K = () => {
                    B.push({
                        name: "main"
                    }), w.value = !1
                };
            return ve(() => {
                c.setCountDown(0)
            }), (C, f) => {
                const D = G("NavBar");
                return u(), _("div", wt, [i(D, {
                    title: $.value,
                    class: "white",
                    "left-arrow": "",
                    onClickLeft: l
                }, null, 8, ["title"]), b(e("div", null, [i(Ve, {
                    "show-validate": N.value,
                    "onUpdate:showValidate": f[0] || (f[0] = R => N.value = R),
                    typeP: L.value,
                    number: d.PhoneNumber,
                    "number-type": d.numberType,
                    onChangeT: z,
                    onChangeN: y
                }, null, 8, ["show-validate", "typeP", "number", "number-type"])], 512), [
                    [S, s.value]
                ]), n(P) ? (u(), be(Me, {
                    key: 0,
                    value: m.value,
                    "onUpdate:value": f[1] || (f[1] = R => m.value = R),
                    typeP: L.value,
                    isShowVerifyT: v.value,
                    sendFunc: J,
                    number: d.PhoneNumber,
                    numberType: d.numberType
                }, null, 8, ["value", "typeP", "isShowVerifyT", "number", "numberType"])) : T("v-if", !0), b(e("div", yt, [e("span", null, a(C.$t("tipVerifyCodeRequired")), 1)], 512), [
                    [S, h.value]
                ]), e("div", bt, [b(e("button", {
                    onClick: U
                }, a(C.$t("nextStep")), 513), [
                    [S, V.value]
                ]), b(e("button", {
                    onClick: F
                }, a(C.$t("complete")), 513), [
                    [S, k.value]
                ])]), i(Pe, {
                    show: w.value,
                    "onUpdate:show": f[2] || (f[2] = R => w.value = R),
                    onConfirm: K,
                    "show-cancel-btn": !1,
                    confirmText: "confirm",
                    pathname: M.value,
                    picname: p.value,
                    title: C.$t("bindsuccess")
                }, {
                    content: Q(() => {
                        var R, me;
                        return [((R = n(t)) == null ? void 0 : R.bindReward) > 0 ? (u(), _("div", kt, [e("div", $t, [e("div", Pt, a(C.$t("award")), 1), e("div", Ct, a(n(se)((me = n(t)) == null ? void 0 : me.bindReward)), 1)])])) : T("v-if", !0)]
                    }),
                    _: 1
                }, 8, ["show", "pathname", "picname", "title"])])
            }
        }
    });
const Nt = oe(St, [
        ["__scopeId", "data-v-90d7db2e"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/main/SettingCenter/UpdatePhone/index.vue"]
    ]),
    Dt = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Nt
    }, Symbol.toStringTag, {
        value: "Module"
    }));
export {
    yn as U, xt as a, Lt as b, Dt as c, Ut as i
};