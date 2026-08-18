import {
    H as le,
    A as fe,
    r as g,
    T as ue,
    C as J,
    a0 as ie,
    D as ce,
    aJ as de,
    I as G,
    J as M,
    R as _,
    K as s,
    P as c,
    Q as v,
    an as O,
    at as he,
    aw as q,
    ax as Y,
    aE as we,
    au as ve,
    b4 as be,
    v as f,
    G as ye,
    W as ee,
    aB as Se,
    aC as ke,
    O as P,
    aA as Ie,
    a_ as Ce,
    al as Re,
    n as xe,
    ao as W
} from "./common.modules-6e40a8be.js";
import {
    d as qe,
    V as Ge,
    P as te,
    v as X,
    S as Te,
    E as He,
    b as Le,
    c as pe,
    e as Je
} from "./page-login-index.vue_vue_type_script_setup_true_lang.ts-d719aba0.js";
import {
    y as je,
    a3 as ge,
    cO as ae,
    bu as Pe,
    a4 as Ke,
    cP as De,
    ck as _e,
    A as j,
    bB as Qe,
    bC as Fe,
    aO as Ae,
    G as me,
    cQ as Be,
    bF as Ee,
    b7 as $e,
    _ as Me,
    bH as Ze,
    n as ze,
    cR as We
} from "./page-activity-ActivityDetail-dd640e64.js";
const Xe = y => (Se("data-v-e26f70e7"), y = y(), ke(), y),
    Ye = ["onKeydown"],
    et = {
        class: "tip"
    },
    tt = {
        key: 0,
        class: "red"
    },
    at = {
        key: 1,
        class: "red"
    },
    st = {
        class: "register__container-tip"
    },
    rt = Xe(() => s("div", {
        class: "tipbg"
    }, null, -1)),
    ot = {
        class: "register__container-tips"
    },
    nt = {
        class: "register__container-invitation"
    },
    it = {
        class: "register__container-invitation__label"
    },
    lt = {
        class: "register__container-invitation__input"
    },
    ut = ["placeholder", "disabled"],
    ct = {
        class: "register__container-remember"
    },
    dt = {
        class: "register__container-button"
    },
    vt = {
        class: "account"
    },
    gt = {
        class: "loginin"
    },
    mt = le({
        __name: "Register",
        props: {
            registerData: {
                type: Object,
                required: !0
            }
        },
        emits: ["submit"],
        setup(y, {
            expose: H,
            emit: L
        }) {
            const C = y,
                {
                    t: e
                } = fe(),
                w = je(),
                i = ge(),
                o = g(!1),
                t = g({
                    number: "",
                    numberType: i.rPwdForm.numberType,
                    smsvcode: "",
                    password: "",
                    rePassword: "",
                    invitecode: "",
                    registerType: "mobile",
                    packId: ae.getPackId() || ""
                }),
                D = g("register");
            t.value.number = "", sessionStorage.getItem("register_a") && (t.value = JSON.parse(sessionStorage.getItem("register_a") || ""), sessionStorage.setItem("register_a", ""));
            const R = ue(),
                F = g(!1),
                b = g(!1),
                A = g({}),
                n = Pe(),
                m = J(() => {
                    var a, r, p, h, u;
                    return !!((r = (a = A.value) == null ? void 0 : a.apkInfo) != null && r.invitationCode || (p = R.currentRoute.value.query) != null && p.invitationCode || (u = (h = R.currentRoute.value.query) == null ? void 0 : h.r_code) != null && u.toString() || n.invitationCode || sessionStorage.getItem("invitecode"))
                }),
                S = J(() => C.registerData.isInvitecode == "1" ? e("plsEnterInvitationCode") : e("notNecessary")),
                B = w.isOpenRegisterPhoneFirstZeroSwitch;
            ie(() => t.value.number, a => {
                i.setCountDown(0)
            }, {
                flush: "post"
            }), ie(() => i.rPwdForm.numberType, a => {
                !t.value.numberType && (t.value.numberType = a)
            }, {
                flush: "post"
            });

            function N() {
                R.push({
                    name: "login"
                })
            }
            const V = async () => {
                if (!_e(t.value.numberType, t.value.number.trim().length)) return i.setCountDown(0), f({
                    message: e("wrongTel"),
                    wordBreak: "break-word"
                });
                await j(Qe({
                    phone: t.value.numberType.replace("+", "") + t.value.number,
                    codeType: Fe.Registr
                })) ? ye(e("sendSuccess")) : setTimeout(() => {
                    i.setCountDown(0)
                }, 500)
            };
            J(() => {
                var h;
                let a = e("regTip2").match(/\d+/);
                "" + t.value.numberType;
                const r = (h = w.getAreaPhoneLenList.find(u => (u == null ? void 0 : u.area) == "+" + t.value.numberType)) == null ? void 0 : h.len;
                let p = 9;
                return (r == null ? void 0 : r.indexOf("-")) != -1 ? p = r == null ? void 0 : r.toString().split("-")[0] : p = r, a ? a[0].substr(0, p) : ""
            });
            const x = a => {
                    const r = a.target;
                    r.value = r.value.replace(/[\s\n\t\r]/g, "")
                },
                U = async () => {
                    if (!_e(t.value.numberType, t.value.number.trim().length)) return f({
                        message: e("wrongTel"),
                        wordBreak: "break-word"
                    });
                    if (t.value.number.charAt(0) === "0" && w.isOpenRegisterPhoneFirstZeroSwitch) return f({
                        message: e("registerNumberTip"),
                        wordBreak: "break-word"
                    });
                    if (C.registerData.registerMobileState !== "1") return f({
                        message: e("registerClose"),
                        wordBreak: "break-word"
                    });
                    if (!t.value.number.trim() || F.value) {
                        F.value = !0;
                        return
                    }
                    if (C.registerData.isOpenRegisterSMS !== "0")
                        if (t.value.smsvcode.trim()) {
                            if (t.value.smsvcode.trim().length != 6) return f({
                                message: e("verifyCode6Digits"),
                                wordBreak: "break-word"
                            })
                        } else return f({
                            message: e("registerTip1"),
                            wordBreak: "break-word"
                        });
                    if (!t.value.password.trim()) return f({
                        message: e("registerTip2"),
                        wordBreak: "break-word"
                    });
                    if (!X.passReg3.test(t.value.password)) {
                        o.value = !0;
                        return
                    }
                    if (!t.value.rePassword.trim()) return f({
                        message: e("registerTip3"),
                        wordBreak: "break-word"
                    });
                    if (t.value.rePassword !== t.value.password) {
                        b.value = !0;
                        return
                    } else b.value = !1;
                    if (!i.userForm.termAndPolicy) return f({
                        message: e("registerDesc1"),
                        wordBreak: "break-word"
                    });
                    C.registerData.hasRegisterCaptcha === "1" ? $() : k("")
                },
                T = a => {
                    t.value.numberType = a
                },
                K = a => {
                    t.value.number = a
                },
                Q = () => {
                    Re("toPath", "ResetPassword"), R.push({
                        name: "About-AboutDetail"
                    })
                },
                E = g(),
                d = g(""),
                {
                    setLoading: l
                } = Ke(),
                k = async a => {
                    ee(async () => {
                        l(!0), E.value.startRequestVerify();
                        const {
                            number: r,
                            numberType: p,
                            smsvcode: h,
                            password: u,
                            invitecode: Z,
                            packId: se
                        } = t.value;
                        let re = {
                            username: p.replace("+", "") + r,
                            smsvcode: h,
                            registerType: t.value.registerType,
                            pwd: u,
                            invitecode: Z,
                            packId: se,
                            domainurl: window.location.hostname,
                            phonetype: Ae(),
                            captchaId: d.value,
                            track: a,
                            deviceId: localStorage.getItem("arvId") || ae.getDeviceId()
                        };
                        i.register(re).then(async I => {
                            var z;
                            if (I) {
                                l(!1);
                                const Oe = me(),
                                    {
                                        token: oe,
                                        tokenHeader: Ne,
                                        parentUserId: Ve
                                    } = I == null ? void 0 : I.data;
                                Oe.setToken(oe), localStorage.setItem("tokenHeader", Ne), localStorage.setItem("numberType", i.getUserForm.numberType), localStorage.setItem("number", i.userForm.number), L("submit"), R.replace("/"), await i.getUserInfo({
                                    signature: oe
                                });
                                const ne = await i.getUserInfo({
                                    signature: oe
                                });
                                Be("prediction", "userId", [Ve]);
                                const {
                                    onTriggerRegister: Ue
                                } = $e();
                                Ue((z = ne == null ? void 0 : ne.data) == null ? void 0 : z.userId)
                            }
                        }).catch(I => {
                            console.log(i.countDown)
                        }).finally(() => {
                            var I;
                            l(!1), (I = E.value) == null || I.setShowHiden(!1)
                        })
                    })
                },
                $ = async () => {
                    ee(async () => {
                        E.value.startRequestGenerate();
                        const a = await j(Ee());
                        a ? (d.value = a.data.captchaId, E.value.endRequestGenerate(a.data.backgroundImage, a.data.sliderImage)) : E.value.endRequestGenerate(null, null)
                    })
                };
            return ce(async () => {
                var r, p, h, u;
                i.setCountDown(0), A.value = await De(["apkInfo"]);
                const a = ((p = (r = A.value) == null ? void 0 : r.apkInfo) == null ? void 0 : p.invitationCode) || ((h = R.currentRoute.value.query.invitationCode) == null ? void 0 : h.toString()) || ((u = R.currentRoute.value.query.r_code) == null ? void 0 : u.toString()) || sessionStorage.getItem("invitecode") || n.invitationCode || "";
                a && (t.value.invitecode = a, sessionStorage.setItem("invitecode", a))
            }), de((a, r) => {
                a.name == "About-AboutDetail" ? sessionStorage.setItem("register_a", JSON.stringify(t.value)) : sessionStorage.setItem("register_a", "")
            }), H({
                showPhoneValidate: F
            }), (a, r) => {
                const p = G("svg-icon"),
                    h = G("van-checkbox");
                return P(), M("div", {
                    class: "register__container",
                    onKeydown: be(U, ["enter"])
                }, [_(qe, {
                    "show-validate": F.value,
                    "onUpdate:showValidate": r[0] || (r[0] = u => F.value = u),
                    number: t.value.number,
                    "onUpdate:number": r[1] || (r[1] = u => t.value.number = u),
                    "number-type": t.value.numberType,
                    type: D.value,
                    onChangeT: T,
                    onChangeN: K,
                    typeP: "register"
                }, null, 8, ["show-validate", "number", "number-type", "type"]), s("div", et, [c(B) ? (P(), M("span", tt, v(c(e)("regTip1")), 1)) : O("v-if", !0), c(B) ? (P(), M("p", at, v(c(e)("regTip2")), 1)) : O("v-if", !0), O("{{ truncateNumber }} ")]), a.registerData.isOpenRegisterSMS !== "0" ? (P(), he(Ge, {
                    key: 0,
                    value: t.value.smsvcode,
                    "onUpdate:value": r[2] || (r[2] = u => t.value.smsvcode = u),
                    sendFunc: V,
                    number: t.value.number,
                    numberType: t.value.numberType
                }, null, 8, ["value", "number", "numberType"])) : O("v-if", !0), _(te, {
                    value: t.value.password,
                    "onUpdate:value": r[3] || (r[3] = u => t.value.password = u),
                    label: c(e)("setPsw")
                }, null, 8, ["value", "label"]), q(s("div", st, [rt, s("span", null, v(c(e)("pswRule")), 1)], 512), [
                    [Y, o.value]
                ]), _(te, {
                    value: t.value.rePassword,
                    "onUpdate:value": r[4] || (r[4] = u => t.value.rePassword = u),
                    label: c(e)("comfirmPsw")
                }, null, 8, ["value", "label"]), q(s("div", ot, [s("span", null, v(c(e)("unmatchedInput")), 1)], 512), [
                    [Y, b.value]
                ]), s("div", nt, [s("div", it, [_(p, {
                    name: "invitation"
                }), s("span", null, v(c(e)("invitationCode")), 1)]), s("div", lt, [q(s("input", {
                    type: "text",
                    "auto-complete": "new-password",
                    autocomplete: "off",
                    name: "userNumber",
                    "onUpdate:modelValue": r[5] || (r[5] = u => t.value.invitecode = u),
                    placeholder: S.value,
                    disabled: m.value,
                    maxlength: "20",
                    onInput: x
                }, null, 40, ut), [
                    [we, t.value.invitecode, void 0, {
                        trim: !0
                    }]
                ])])]), s("div", ct, [_(h, {
                    modelValue: c(i).userForm.termAndPolicy,
                    "onUpdate:modelValue": r[7] || (r[7] = u => c(i).userForm.termAndPolicy = u)
                }, {
                    default: ve(() => [Ie(v(c(e)("readNagree")) + " ", 1), s("span", {
                        onClick: r[6] || (r[6] = Ce(u => Q(), ["stop"]))
                    }, v(c(e)("desPrivacy")), 1)]),
                    _: 1
                }, 8, ["modelValue"])]), s("div", dt, [s("button", {
                    onClick: U
                }, v(c(e)("register")), 1), s("button", {
                    class: "login",
                    onClick: N
                }, [s("div", vt, v(c(e)("iHaveAcount")), 1), s("div", gt, v(c(e)("goLogin")), 1)])]), _(Te, {
                    ref_key: "captchaRef",
                    ref: E,
                    "refresh-color": "#FFFFFF",
                    "show-refresh": !0,
                    onFinish: k,
                    onRefresh: $
                }, null, 512)], 40, Ye)
            }
        }
    });
const pt = Me(mt, [
        ["__scopeId", "data-v-e26f70e7"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Login/Register.vue"]
    ]),
    _t = y => (Se("data-v-1679e191"), y = y(), ke(), y),
    ft = ["onKeydown"],
    ht = {
        class: "register__container-tip"
    },
    wt = _t(() => s("div", {
        class: "tipbg"
    }, null, -1)),
    bt = {
        class: "register__container-tips"
    },
    yt = {
        class: "register__container-invitation"
    },
    St = {
        class: "register__container-invitation__label"
    },
    kt = {
        class: "register__container-invitation__input"
    },
    It = ["placeholder", "disabled"],
    Ct = {
        class: "register__container-remember"
    },
    Rt = {
        class: "register__container-button"
    },
    Tt = {
        class: "account"
    },
    Pt = {
        class: "loginin"
    },
    Dt = le({
        __name: "EmailRegister",
        props: {
            registerData: {
                type: Object,
                required: !0
            }
        },
        emits: ["submit"],
        setup(y, {
            expose: H,
            emit: L
        }) {
            const C = y,
                {
                    t: e
                } = fe(),
                w = g(!1),
                i = ge(),
                o = g({
                    smsvcode: "",
                    password: "",
                    rePassword: "",
                    invitecode: "",
                    email: "",
                    registerType: "email",
                    packId: ae.getPackId() || ""
                }),
                t = g("register");
            sessionStorage.getItem("register") && (o.value = JSON.parse(sessionStorage.getItem("register") || ""), sessionStorage.setItem("register", ""));
            const D = ue(),
                R = Pe(),
                F = g(!1),
                b = g(!1),
                A = g({}),
                n = J(() => {
                    var d, l, k;
                    return !!((l = (d = A.value) == null ? void 0 : d.apkInfo) != null && l.invitationCode || (k = D.currentRoute.value.query) != null && k.invitationCode)
                }),
                m = J(() => C.registerData.isInvitecode == "1" ? e("plsEnterInvitationCode") : e("notNecessary"));
            ie(() => o.value.email, d => {
                i.setCountDown(0)
            }, {
                flush: "post"
            });

            function S() {
                D.push({
                    name: "login"
                })
            }
            const B = async () => {
                    if (!X.email1.test(o.value.email)) return i.setCountEmailDown(0), f({
                        message: e(pe.email),
                        wordBreak: "break-word"
                    });
                    await j(Ze({
                        email: o.value.email,
                        emailType: Fe.Registr
                    })) ? ye(e("sendSuccess")) : i.setCountEmailDown(0)
                },
                N = d => {
                    const l = d.target;
                    console.log("ggg", l.value.replace(/\s/g, "")), l.value = l.value.replace(/[\s\n\t\r]/g, "")
                },
                V = async () => {
                    if (C.registerData.registerEmailState !== "1") return f({
                        message: e("registerClose"),
                        wordBreak: "break-word"
                    });
                    if (C.registerData.isOpenRegisterEmail !== "0")
                        if (o.value.smsvcode.trim()) {
                            if (o.value.smsvcode.trim().length != 6) return f({
                                message: e("verifyCode6Digits"),
                                wordBreak: "break-word"
                            })
                        } else return f({
                            message: e("registerTip6"),
                            wordBreak: "break-word"
                        });
                    if (!X.email1.test(o.value.email)) return f({
                        message: e(pe.email),
                        wordBreak: "break-word"
                    });
                    if (!o.value.password.trim()) return f({
                        message: e("registerTip2"),
                        wordBreak: "break-word"
                    });
                    if (!X.passReg3.test(o.value.password)) {
                        w.value = !0;
                        return
                    }
                    if (!o.value.rePassword.trim()) return f({
                        message: e("registerTip3"),
                        wordBreak: "break-word"
                    });
                    if (o.value.rePassword !== o.value.password) {
                        b.value = !0;
                        return
                    } else b.value = !1;
                    if (!i.userForm.termAndPolicy) return f({
                        message: e("registerDesc1"),
                        wordBreak: "break-word"
                    });
                    C.registerData.hasRegisterCaptcha === "1" ? E() : Q("")
                },
                x = d => {
                    o.value.email = d
                },
                U = () => {
                    Re("toPath", "ResetPassword"), D.push({
                        name: "About-AboutDetail"
                    })
                },
                T = g(),
                K = g(""),
                Q = async d => {
                    ee(async () => {
                        T.value.startRequestVerify();
                        const {
                            smsvcode: l,
                            password: k,
                            invitecode: $,
                            packId: a
                        } = o.value;
                        let r = {
                            username: o.value.email,
                            smsvcode: l,
                            registerType: o.value.registerType,
                            pwd: k,
                            invitecode: $,
                            domainurl: window.location.hostname,
                            phonetype: Ae(),
                            captchaId: K.value,
                            track: d,
                            deviceId: localStorage.getItem("arvId") || ae.getDeviceId(),
                            packId: a
                        };
                        i.register(r).then(async p => {
                            var h;
                            if (p) {
                                const u = me(),
                                    {
                                        token: Z,
                                        tokenHeader: se,
                                        parentUserId: re
                                    } = p == null ? void 0 : p.data;
                                u.setToken(Z), localStorage.setItem("tokenHeader", se), localStorage.setItem("numberType", i.getUserForm.numberType), localStorage.setItem("number", i.userForm.number), L("submit"), D.replace("/");
                                const I = await i.getUserInfo({
                                    signature: Z
                                });
                                Be("prediction", "userId", [re || ""]);
                                const {
                                    onTriggerRegister: z
                                } = $e();
                                z((h = I == null ? void 0 : I.data) == null ? void 0 : h.userId)
                            }
                        }).catch(p => {
                            console.log(i.countEmailDown)
                        }).finally(() => {
                            T.value.setShowHiden(!1)
                        })
                    })
                },
                E = async () => {
                    ee(async () => {
                        T.value.startRequestGenerate();
                        const d = await j(Ee());
                        d ? (K.value = d.data.captchaId, T.value.endRequestGenerate(d.data.backgroundImage, d.data.sliderImage)) : T.value.endRequestGenerate(null, null)
                    })
                };
            return ce(async () => {
                var l, k, $, a;
                i.setCountEmailDown(0), A.value = await De(["apkInfo"]);
                const d = ((k = (l = A.value) == null ? void 0 : l.apkInfo) == null ? void 0 : k.invitationCode) || (($ = D.currentRoute.value.query.invitationCode) == null ? void 0 : $.toString()) || ((a = D.currentRoute.value.query.r_code) == null ? void 0 : a.toString()) || sessionStorage.getItem("invitecode") || R.invitationCode || "";
                d && (o.value.invitecode = d)
            }), de((d, l) => {
                d.name == "About-AboutDetail" ? sessionStorage.setItem("register", JSON.stringify(o.value)) : sessionStorage.setItem("register", "")
            }), H({
                showPhoneValidate: F
            }), (d, l) => {
                const k = G("svg-icon"),
                    $ = G("van-checkbox");
                return P(), M("div", {
                    class: "register__container",
                    onKeydown: be(V, ["enter"])
                }, [_(He, {
                    ref: "email",
                    type: t.value,
                    email: o.value.email,
                    onChangeN: x
                }, null, 8, ["type", "email"]), d.registerData.isOpenRegisterEmail !== "0" ? (P(), he(Le, {
                    key: 0,
                    value: o.value.smsvcode,
                    "onUpdate:value": l[0] || (l[0] = a => o.value.smsvcode = a),
                    sendFunc: B,
                    email: o.value.email
                }, null, 8, ["value", "email"])) : O("v-if", !0), _(te, {
                    value: o.value.password,
                    "onUpdate:value": l[1] || (l[1] = a => o.value.password = a),
                    label: c(e)("setPsw")
                }, null, 8, ["value", "label"]), q(s("div", ht, [wt, s("span", null, v(c(e)("pswRule")), 1)], 512), [
                    [Y, w.value]
                ]), _(te, {
                    value: o.value.rePassword,
                    "onUpdate:value": l[2] || (l[2] = a => o.value.rePassword = a),
                    label: c(e)("comfirmPsw")
                }, null, 8, ["value", "label"]), q(s("div", bt, [s("span", null, v(c(e)("unmatchedInput")), 1)], 512), [
                    [Y, b.value]
                ]), s("div", yt, [s("div", St, [_(k, {
                    name: "invitation"
                }), s("span", null, v(c(e)("invitationCode")), 1)]), s("div", kt, [q(s("input", {
                    type: "text",
                    "auto-complete": "new-password",
                    autocomplete: "off",
                    name: "userNumber",
                    "onUpdate:modelValue": l[3] || (l[3] = a => o.value.invitecode = a),
                    placeholder: m.value,
                    disabled: n.value,
                    maxlength: "20",
                    onInput: N
                }, null, 40, It), [
                    [we, o.value.invitecode, void 0, {
                        trim: !0
                    }]
                ])])]), s("div", Ct, [_($, {
                    modelValue: c(i).userForm.termAndPolicy,
                    "onUpdate:modelValue": l[5] || (l[5] = a => c(i).userForm.termAndPolicy = a)
                }, {
                    default: ve(() => [Ie(v(c(e)("readNagree")) + " ", 1), s("span", {
                        onClick: l[4] || (l[4] = Ce(a => U(), ["stop"]))
                    }, v(c(e)("desPrivacy")), 1)]),
                    _: 1
                }, 8, ["modelValue"])]), s("div", Rt, [s("button", {
                    onClick: V
                }, v(c(e)("register")), 1), s("button", {
                    class: "login",
                    onClick: S
                }, [s("div", Tt, v(c(e)("iHaveAcount")), 1), s("div", Pt, v(c(e)("goLogin")), 1)])]), _(Te, {
                    ref_key: "captchaRef",
                    ref: T,
                    "refresh-color": "#FFFFFF",
                    "show-refresh": !0,
                    onFinish: Q,
                    onRefresh: E
                }, null, 512)], 40, ft)
            }
        }
    });
const Ft = Me(Dt, [
        ["__scopeId", "data-v-1679e191"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Login/EmailRegister.vue"]
    ]),
    At = {
        class: "resgister__C"
    },
    Bt = {
        class: "resgister__C-heading"
    },
    Et = {
        class: "resgister__C-heading__title"
    },
    $t = {
        class: "resgister__C-heading__subTitle"
    },
    Mt = {
        class: "login_container-tab"
    },
    Ot = {
        class: "resgister__C-form"
    },
    xt = le({
        __name: "index",
        setup(y) {
            const {
                openAll: H
            } = ze(), L = me(), C = ge();
            g("");
            const e = g({
                    isRegisterState: "1",
                    SMSstate: "0",
                    registerStateMsg: "",
                    hasRegisterCaptcha: "0",
                    registerEmailState: "0",
                    registerMobileState: "0",
                    isOpenRegisterSMS: "0",
                    isOpenRegisterEmail: "0",
                    isInvitecode: "0"
                }),
                w = g("phone"),
                i = ue();
            L.token && i.push({
                name: "home"
            });
            const o = n => {
                w.value = n
            };
            de((n, m, S) => {
                S(), n.name === "home" && H()
            });
            const t = g();

            function D() {
                i.push({
                    name: "home"
                })
            }
            async function R() {
                var m, S, B, N, V, x, U, T;
                const n = await j(We());
                n && (e.value.isRegisterState = n.data.registerState, e.value.registerStateMsg = n.data.registerStateMsg, e.value.registerEmailState = n.data.registerEmailState, e.value.registerMobileState = (m = n.data) == null ? void 0 : m.registerMobileState, e.value.isOpenRegisterSMS = (S = n.data) == null ? void 0 : S.isOpenRegisterSMS, e.value.isOpenRegisterEmail = (B = n.data) == null ? void 0 : B.isOpenRegisterEmail, e.value.hasRegisterCaptcha = n.data.isOpenRegisterCaptcha, e.value.isInvitecode = (N = n.data) == null ? void 0 : N.isInvitecode, C.setTermAndPolicy(((V = n.data) == null ? void 0 : V.registerPrivacyChecked) === "1"), console.log("res", n), Number(n.data.registerEmailState) + Number((x = n.data) == null ? void 0 : x.registerMobileState) == 0 ? (((U = n.data) == null ? void 0 : U.isOpenRegisterSMS) !== "1" && (w.value = "email"), i.push({
                    name: "login"
                })) : (e.value.registerSMSState = n.data.registerSMSState, e.value.registerEmailState !== "0" && ((T = n.data) == null ? void 0 : T.registerMobileState) == "0" && (w.value = "email")))
            }
            R();

            function F() {
                const m = window.location.hash.match(/invitationCode=([\d]+)/);
                return m ? m[1] : null
            }
            const b = g(null),
                A = () => {
                    b.value && (console.log("提交邀请码:", b.value), window.gtag && window.gtag("event", "register_button_click", {
                        invitation_code: b.value
                    }))
                };
            return F(), ce(async () => {
                b.value = F(), b.value && (window.gtag ? (window.gtag("event", "page_view_with_invitation", {
                    invitation_code: b.value
                }), console.log("Google Analytics 已初始化，发送页面浏览事件")) : console.warn("Google Analytics 未初始化，无法发送事件"));
                const {
                    default: n
                } = await xe(() =>
                    import ("./chunk.fingerprintjs-ecece7fc.js"), ["assets/js/chunk.fingerprintjs-ecece7fc.js", "assets/js/common.modules-6e40a8be.js", "assets/css/common-05d2aa17.css"]);
                localStorage.getItem("arvId") || n.load().then(m => {
                    m.get().then(S => {
                        localStorage.setItem("arvId", S.visitorId)
                    })
                }).catch(m => {
                    console.error("Error generating fingerprint:", m)
                })
            }), (n, m) => {
                const S = G("NavBar"),
                    B = G("svg-icon");
                return P(), M("div", At, [_(S, {
                    onClickLeft: D,
                    leftArrow: !0,
                    headLogo: !0,
                    class: "main"
                }, {
                    right: ve(() => [_(Je)]),
                    _: 1
                }), s("div", Bt, [s("h1", Et, v(n.$t("register")), 1), s("div", $t, [s("span", null, v(n.$t("registerbyphoneoremail")), 1)])]), s("div", Mt, [e.value.registerMobileState != "0" ? (P(), M("div", {
                    key: 0,
                    class: W(["tab", [w.value == "phone" ? "active" : ""]]),
                    onClick: m[0] || (m[0] = N => o("phone"))
                }, [_(B, {
                    name: "phone"
                }), s("div", null, v(n.$t("phoneregister")), 1)], 2)) : O("v-if", !0), e.value.registerEmailState != "0" ? (P(), M("div", {
                    key: 1,
                    class: W(["tab", [w.value == "email" ? "active" : ""]]),
                    onClick: m[1] || (m[1] = N => o("email"))
                }, [_(B, {
                    name: "email"
                }), s("div", null, v(n.$t("emailregister")), 1)], 2)) : O("v-if", !0)]), s("div", Ot, [e.value.registerMobileState != "0" ? (P(), M("div", {
                    key: 0,
                    class: W(["tab-content", [w.value == "phone" ? "activecontent" : ""]])
                }, [_(pt, {
                    ref_key: "register",
                    ref: t,
                    registerData: e.value,
                    onSubmit: A
                }, null, 8, ["registerData"])], 2)) : O("v-if", !0), e.value.registerEmailState != "0" ? (P(), M("div", {
                    key: 1,
                    class: W(["tab-content", [w.value == "email" ? "activecontent" : ""]])
                }, [_(Ft, {
                    ref_key: "register",
                    ref: t,
                    registerData: e.value,
                    onSubmit: A
                }, null, 8, ["registerData"])], 2)) : O("v-if", !0)])])
            }
        }
    });
export {
    xt as _
};