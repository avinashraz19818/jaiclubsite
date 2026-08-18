import {
    H as te,
    A as me,
    aT as Ot,
    D as _e,
    J as u,
    K as e,
    P as k,
    an as $,
    aA as L,
    Q as t,
    G as qe,
    O as i,
    av as ht,
    I as R,
    aq as tt,
    R as v,
    au as G,
    $ as fa,
    aB as Ie,
    aC as Ae,
    T as ve,
    r as g,
    B as he,
    M as Q,
    N as $e,
    ao as oe,
    at as ye,
    C as z,
    aw as le,
    ax as pt,
    aE as we,
    U as We,
    az as Fe,
    v as E,
    a0 as je,
    F as wt,
    a_ as Wt,
    u as ya,
    bB as ga,
    bF as $a,
    b2 as Mt,
    q as vt,
    Y as ka,
    ay as Bt,
    bE as ba
} from "./common.modules-6e40a8be.js";
import {
    cz as Xe,
    a4 as Pe,
    A as X,
    co as Ut,
    g as ge,
    c as re,
    b as it,
    _ as ae,
    c_ as Ca,
    dQ as Ye,
    bP as Ta,
    bQ as Na,
    L as Ke,
    dR as Sa,
    dS as Vt,
    d5 as Ia,
    y as Re,
    dT as Oe,
    a1 as Lt,
    dU as Aa,
    a5 as jt,
    a3 as ft,
    G as qt,
    dh as Wa,
    aa as Ze,
    dV as Ba,
    dW as Ua,
    ab as Da,
    h as lt,
    dX as Ft,
    dY as Pa,
    dZ as Ge,
    cZ as ze,
    bC as Te,
    d_ as Ra,
    ck as nt,
    d$ as zt,
    e0 as Oa,
    e1 as Ma,
    e2 as Et,
    e3 as rt,
    e4 as Va,
    e5 as La,
    e6 as ja,
    e7 as qa,
    e8 as Fa,
    e9 as za,
    ea as Ea,
    eb as xt,
    dD as Ht,
    ec as xa,
    ed as Ha,
    dd as Ka,
    ee as Za,
    c$ as Ga,
    ef as Qa,
    bW as Ya,
    eg as Xa
} from "./page-activity-ActivityDetail-dd640e64.js";
import {
    P as Ja,
    v as Kt,
    c as Zt
} from "./page-login-index.vue_vue_type_script_setup_true_lang.ts-d719aba0.js";
import {
    E as Je
} from "./page-activity-Bonus-fb1756d3.js";
import {
    L as en
} from "./page-activity-DailySignIn-ba87f2c6.js";
import {
    D as _t
} from "./page-activity-Championship-a8f79f5a.js";
import {
    N as tn
} from "./page-wallet-Recharge-c3ed02c6.js";
import {
    u as an,
    a as Ee,
    S as xe
} from "./page-test-index.vue_vue_type_script_setup_true_lang.tsx-a8e87f40.js";
import {
    S as nn
} from "./page-promotion-MyInvitation-36919ae9.js";
const on = {
        class: "balanceAssets"
    },
    sn = {
        class: "balanceAssets__header"
    },
    ln = {
        class: "balanceAssets__header__left"
    },
    rn = ["src"],
    dn = {
        class: "balanceAssets__main"
    },
    cn = ["src"],
    un = te({
        __name: "BalanceAssetsW",
        props: {
            data_NewSetWithdrawal: {
                type: null,
                required: !0
            },
            withdrawalsrule: {
                type: null,
                required: !0
            }
        },
        setup(f) {
            const n = f,
                {
                    t: s
                } = me();
            Xe();
            const {
                setLoading: _
            } = Pe(), l = Ot(n, "withdrawalsrule");
            async function r() {
                _(!0);
                const d = await X(Ut());
                d && (l.value.amount = d.data.amount, qe(s("refreshSuccess"))), _(!1)
            }
            return _e(async () => {
                const d = await X(Ut());
                d && (l.value.amount = d.data.amount)
            }), (d, o) => (i(), u("div", on, [e("div", sn, [e("div", ln, [e("img", {
                src: k(ge)("wallet", "balance")
            }, null, 8, rn), $(" 可用余额 "), L(" " + t(d.$t("vailableBalance")), 1)])]), e("div", dn, [e("p", null, t(k(re)(l.value.amount)), 1), e("img", {
                src: k(it)("wallet/recharge", "refresh"),
                alt: "",
                onClick: r
            }, null, 8, cn)])]))
        }
    });
const pn = ae(un, [
        ["__scopeId", "data-v-0879c174"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Wallet/Withdraw/BalanceAssetsW.vue"]
    ]),
    yt = f => (Ie("data-v-6981cc49"), f = f(), Ae(), f),
    vn = {
        class: "otp"
    },
    _n = {
        class: "otp-header"
    },
    mn = yt(() => e("span", {
        class: "otp-header-left"
    }, null, -1)),
    hn = yt(() => e("span", {
        class: "otp-header-right"
    }, null, -1)),
    wn = {
        class: "otp-content"
    },
    fn = {
        class: "otp-hit"
    },
    yn = {
        key: 0
    },
    gn = {
        class: "otp-title"
    },
    $n = {
        class: "otp-title"
    },
    kn = {
        class: "otp-btns"
    },
    bn = {
        class: "otp-footer"
    },
    Cn = yt(() => e("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "60",
        height: "60",
        viewBox: "0 0 60 60",
        fill: "none"
    }, [e("path", {
        d: "M30 57C44.9117 57 57 44.9117 57 30C57 15.0883 44.9117 3 30 3C15.0883 3 3 15.0883 3 30C3 44.9117 15.0883 57 30 57Z",
        stroke: "white",
        "stroke-width": "4",
        "stroke-linejoin": "round"
    }), e("path", {
        d: "M43 17L17 43",
        stroke: "white",
        "stroke-width": "4",
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
    }), e("path", {
        d: "M17 17L43 43",
        stroke: "white",
        "stroke-width": "4",
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
    })], -1)),
    Tn = [Cn],
    Nn = te({
        __name: "otp",
        props: {
            code: {
                type: String,
                default: ""
            },
            mobile: {
                type: String,
                default: ""
            },
            bank: {
                type: String,
                default: ""
            },
            upi: {
                type: String,
                default: ""
            },
            bid: {
                type: Number
            },
            withdrawalId: {
                type: Number
            },
            withdrawalAmount: {
                type: Number
            }
        },
        emits: ["update:code", "confirm", "close"],
        setup(f, {
            emit: n
        }) {
            const s = f,
                {
                    code: _
                } = ht(s, n),
                {
                    t: l
                } = me(),
                {
                    close: r
                } = an(),
                {
                    getOTPCode: d,
                    getWithdrawalOTPCode: o,
                    getWithdrawalUsendOtpByWithdrawId: h,
                    isCount: w,
                    seconds: a
                } = Ca({
                    time: 60
                }),
                m = async () => {
                    if (s.withdrawalId) {
                        await h({
                            withdrawId: s.withdrawalId,
                            categoryId: 27
                        });
                        return
                    }
                    if (s.bid) {
                        await o({
                            categoryId: 27,
                            bid: s.bid
                        });
                        return
                    }
                    await d({
                        categoryId: 27,
                        mobileNo: s.mobile,
                        accountNo: s.upi,
                        bankCode: s.bank
                    })
                },
                p = () => {
                    r(), n("close")
                },
                B = async () => {
                    _.value && n("confirm")
                };
            return (c, D) => {
                const y = R("van-field"),
                    A = R("van-button");
                return i(), u("div", vn, [e("div", _n, [mn, tt(c.$slots, "header", {}, () => [e("h5", null, t(k(l)("verifyOpt")), 1)], !0), hn]), e("div", wn, [e("div", null, [e("div", fn, [e("p", null, t(f.withdrawalAmount !== 0 ? c.$t("paymentTips") : c.$t("currentPaymentTips")) + "！", 1), e("p", null, t(c.$t("paymentMethod")) + "：" + t(k(Ye)(f.bank)), 1), e("p", null, "UPI ID ： " + t(f.upi), 1), f.withdrawalAmount ? (i(), u("p", yn, t(c.$t("withdrawalA")) + " : " + t(k(re)(f.withdrawalAmount)), 1)) : $("v-if", !0)]), e("div", gn, t(c.$t("phoneN")), 1), v(y, {
                    center: "",
                    type: "digit",
                    placeholder: c.$t("phoneN"),
                    disabled: !0,
                    "model-value": f.mobile
                }, null, 8, ["placeholder", "model-value"]), e("div", $n, t(c.$t("VerificationCode")), 1), v(y, {
                    center: "",
                    type: "digit",
                    placeholder: c.$t("phEnterVerificationCode"),
                    maxlength: 6,
                    modelValue: k(_),
                    "onUpdate:modelValue": D[0] || (D[0] = T => fa(_) ? _.value = T : null)
                }, {
                    button: G(() => [v(A, {
                        class: "otp-code",
                        disabled: k(w),
                        size: "small",
                        type: "primary",
                        onClick: m
                    }, {
                        default: G(() => [L(t(k(w) ? `${k(a)}S` : c.$t("send")), 1)]),
                        _: 1
                    }, 8, ["disabled"])]),
                    _: 1
                }, 8, ["placeholder", "modelValue"])]), e("div", kn, [v(A, {
                    type: "primary",
                    disabled: !k(_),
                    onClick: B
                }, {
                    default: G(() => [L(t(c.$t("submit")), 1)]),
                    _: 1
                }, 8, ["disabled"]), v(A, {
                    onClick: p
                }, {
                    default: G(() => [L(t(c.$t("cancel")), 1)]),
                    _: 1
                })])]), e("div", bn, [tt(c.$slots, "footer", {}, () => [e("span", {
                    onClick: p
                }, Tn)], !0)])])
            }
        }
    });
const dt = ae(Nn, [
        ["__scopeId", "data-v-6981cc49"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Wallet/Withdraw/otp.vue"]
    ]),
    Sn = {
        class: "rechargeh__container"
    },
    In = {
        class: "rechargeh__container-head"
    },
    An = {
        class: "rechargeh__container-content"
    },
    Wn = {
        class: "rechargeh__container-content__item-header ar-1px-b"
    },
    Bn = {
        class: "rechargeh__container-content__item-body"
    },
    Un = {
        key: 0
    },
    Dn = {
        class: "rechargeh__container-footer"
    },
    Pn = te({
        __name: "WithdrawHistory",
        setup(f, {
            expose: n
        }) {
            const s = ve(),
                {
                    setLoading: _
                } = Pe(),
                {
                    t: l
                } = me(),
                r = g([]),
                d = he({
                    pageNo: 1,
                    pageSize: 5,
                    startDate: "",
                    endDate: "",
                    state: -1,
                    type: -1
                }),
                o = g({}),
                h = g(""),
                w = g(!1),
                a = c => {
                    o.value = Object.assign({}, c.upiAccountInfo || {}, {
                        withdrawID: c.withdrawID
                    }), w.value = !0
                };

            function m() {
                s.push({
                    name: "WithdrawHistory"
                })
            }
            async function p() {
                _(!0);
                const c = await X(Sa(d));
                c && (r.value = c.data.list), _(!1)
            }
            const B = async () => {
                var D;
                await X(Vt({
                    withdrawId: (D = o.value) == null ? void 0 : D.withdrawID,
                    smsCode: h.value,
                    categoryId: 27
                })) && (w.value = !1, qe({
                    type: "success",
                    message: l("verifySuccess"),
                    duration: 2e3
                }), await p())
            };
            return _e(async () => {
                await p()
            }), n({
                getWithdrawLog: p
            }), (c, D) => {
                const y = R("svg-icon"),
                    A = R("van-button"),
                    T = R("van-dialog");
                return i(), u("div", Sn, [e("div", In, [v(y, {
                    name: "historyHead"
                }), e("h1", null, t(c.$t("whTitle5")), 1)]), e("div", An, [r.value.length > 0 ? (i(!0), u(Q, {
                    key: 0
                }, $e(r.value, (S, q) => (i(), u("div", {
                    class: "rechargeh__container-content__item",
                    key: q
                }, [$(' <div class="rechargeh__container-content__item-header ar-1px-b" @click="onToDetail(item.state)"> '), e("div", Wn, [e("span", null, t(c.$t("withdraw")), 1), e("span", {
                    class: oe({
                        stateR: S.state === 0,
                        stateG: S.state === 1
                    })
                }, [L(t(k(Ta)(k(Na).WithdrawState, S.state)) + " ", 1), $(' <van-icon name="arrow" /> ')], 2)]), e("div", Bn, [e("div", null, [e("span", null, t(c.$t("amount")), 1), e("span", null, t(k(re)(S.price)), 1)]), e("div", null, [e("span", null, t(c.$t("type")), 1), e("span", null, t(S.withdrawName), 1)]), e("div", null, [e("span", null, t(c.$t("time")), 1), e("span", null, t(S.addTime), 1)]), e("div", null, [e("span", null, t(c.$t("orderNo")), 1), e("span", null, t(S.withdrawNumber), 1), v(y, {
                    onClick: N => k(Ke)(S.withdrawNumber.toString()),
                    name: "copy"
                }, null, 8, ["onClick"])]), S.needKycConnect && S.state === 3 && S.type == 27 ? (i(), u("div", Un, [v(A, {
                    size: "small",
                    onClick: N => a(S),
                    type: "danger",
                    block: ""
                }, {
                    default: G(() => [L(t(c.$t("verifyOpt")), 1)]),
                    _: 2
                }, 1032, ["onClick"])])) : $("v-if", !0)])]))), 128)) : (i(), ye(Je, {
                    key: 1
                }))]), e("div", Dn, [e("button", {
                    onClick: m
                }, t(c.$t("allRecords")), 1)]), v(T, {
                    teleport: "body",
                    show: w.value,
                    "onUpdate:show": D[2] || (D[2] = S => w.value = S),
                    showConfirmButton: !1,
                    width: "fit-content",
                    "lazy-render": ""
                }, {
                    default: G(() => [v(dt, {
                        withdrawalId: o.value.withdrawID,
                        bank: o.value.bankCode,
                        upi: o.value.accountNo,
                        mobile: o.value.mobileNO,
                        code: h.value,
                        "onUpdate:code": D[0] || (D[0] = S => h.value = S),
                        onConfirm: B,
                        onClose: D[1] || (D[1] = S => w.value = !1)
                    }, null, 8, ["withdrawalId", "bank", "upi", "mobile", "code"])]),
                    _: 1
                }, 8, ["show"])])
            }
        }
    });
const mt = ae(Pn, [
        ["__scopeId", "data-v-30972a14"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Wallet/Withdraw/WithdrawHistory.vue"]
    ]),
    Rn = {
        class: "withdrawWay"
    },
    On = ["src"],
    Mn = ["src"],
    Vn = {
        key: 0,
        class: "gift"
    },
    Ln = ["src"],
    jn = ["src"],
    qn = ["src"],
    Fn = ["src"],
    zn = ["onClick"],
    En = ["src"],
    xn = ["src"],
    Hn = te({
        __name: "withdrawalTypes",
        props: {
            data_NewSetWithdrawal: {
                type: null,
                required: !0
            },
            withdrawalTypeslist: {
                type: Array,
                required: !0
            },
            c2cAward: {
                type: Number,
                required: !0
            },
            maxRechargeRifts: {
                type: Number,
                required: !0
            },
            ArRechargeRifts: {
                type: Number,
                required: !0
            }
        },
        emits: ["onSelectWithdrawalType"],
        setup(f, {
            emit: n
        }) {
            const s = f,
                _ = z(() => s.withdrawalTypeslist.find(o => o.withdrawID == 20)),
                l = z(() => s.withdrawalTypeslist.find(o => o.withdrawID == 21)),
                r = z(() => s.withdrawalTypeslist.find(o => o.withdrawID == 22));

            function d(o) {
                n("onSelectWithdrawalType", o)
            }
            return (o, h) => (i(), u("div", Rn, [_.value ? (i(), u("div", {
                key: 0,
                class: oe(["c2c", {
                    active: o.data_NewSetWithdrawal.type == 20
                }]),
                onClick: h[0] || (h[0] = w => d({
                    withdrawID: 20
                }))
            }, [o.data_NewSetWithdrawal.type != _.value.withdrawID ? (i(), u("img", {
                key: 0,
                src: _.value.withBeforeImgUrl
            }, null, 8, On)) : (i(), u("img", {
                key: 1,
                src: _.value.withAfterImgUrl
            }, null, 8, Mn)), e("div", null, [e("div", null, t(_.value.name), 1), o.c2cAward > 0 ? (i(), u(Q, {
                key: 0
            }, [L(t(o.$t("c2cEGReward", [o.c2cAward ? k(Ia)(o.c2cAward, 100) : 0])), 1)], 64)) : $("v-if", !0)])], 2)) : $("v-if", !0), l.value ? (i(), u("div", {
                key: 1,
                class: oe(["c2c Ar", {
                    active: o.data_NewSetWithdrawal.type == 21
                }]),
                onClick: h[1] || (h[1] = w => d({
                    withdrawID: 21
                }))
            }, [o.maxRechargeRifts > 0 || o.ArRechargeRifts > 0 ? (i(), u("div", Vn, [e("span", null, t(o.maxRechargeRifts > 0 ? `${o.maxRechargeRifts}%` : "") + t(o.ArRechargeRifts > 0 ? `+${o.ArRechargeRifts}%` : ""), 1)])) : $("v-if", !0), o.data_NewSetWithdrawal.type != l.value.withdrawID ? (i(), u("img", {
                key: 1,
                src: l.value.withBeforeImgUrl
            }, null, 8, Ln)) : (i(), u("img", {
                key: 2,
                src: l.value.withAfterImgUrl
            }, null, 8, jn)), e("div", null, [e("div", null, t(l.value.name), 1), e("p", null, t(l.value.withdrawTip || o.$t("withdrawTip5")), 1)])], 2)) : $("v-if", !0), r.value ? (i(), u("div", {
                key: 2,
                class: oe(["c2c Ar", {
                    active: o.data_NewSetWithdrawal.type == 22
                }]),
                onClick: h[2] || (h[2] = w => d({
                    withdrawID: 22
                }))
            }, [o.data_NewSetWithdrawal.type != r.value.withdrawID ? (i(), u("img", {
                key: 0,
                src: r.value.withBeforeImgUrl
            }, null, 8, qn)) : (i(), u("img", {
                key: 1,
                src: r.value.withAfterImgUrl
            }, null, 8, Fn)), e("div", null, [e("div", null, t(r.value.name), 1)])], 2)) : $("v-if", !0), (i(!0), u(Q, null, $e(o.withdrawalTypeslist, w => (i(), u(Q, {
                key: w.withdrawID
            }, [
                [20, 21, 22].includes(w.withdrawID) ? $("v-if", !0) : (i(), u("div", {
                    key: 0,
                    class: oe({
                        select: o.data_NewSetWithdrawal.type == w.withdrawID
                    }),
                    onClick: a => d(w)
                }, [e("div", null, [o.data_NewSetWithdrawal.type != w.withdrawID ? (i(), u("img", {
                    key: 0,
                    src: w.withBeforeImgUrl
                }, null, 8, En)) : (i(), u("img", {
                    key: 1,
                    src: w.withAfterImgUrl
                }, null, 8, xn))]), e("span", null, t(w.name), 1)], 10, zn))
            ], 64))), 128))]))
        }
    });
const Kn = ae(Hn, [
        ["__scopeId", "data-v-9bae072d"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Wallet/Withdraw/withdrawalTypes.vue"]
    ]),
    Zn = {
        class: "quickWay"
    },
    Gn = {
        class: "quickWay-title"
    },
    Qn = {
        class: "quickWay-list"
    },
    Yn = ["onClick"],
    Xn = te({
        __name: "upiQuickTypes",
        props: {
            bankList: {
                type: Array,
                required: !0
            },
            bankCode: {
                type: String,
                required: !0
            }
        },
        emits: ["onSelectWithdrawalType"],
        setup(f, {
            emit: n
        }) {
            function s(_) {
                n("onSelectWithdrawalType", _.bankCode)
            }
            return (_, l) => {
                const r = R("svg-icon");
                return i(), u("div", Zn, [e("div", Gn, [v(r, {
                    name: "bankCard"
                }), e("p", null, t(_.$t("paymentMethods")), 1)]), e("div", Qn, [(i(!0), u(Q, null, $e(_.bankList, d => (i(), u("div", {
                    class: oe(["quickWay-item", {
                        select: _.bankCode == d.bankCode
                    }]),
                    onClick: o => s(d),
                    key: d.bankCode
                }, [e("div", null, [v(r, {
                    name: d.bankCode
                }, null, 8, ["name"])]), e("span", null, t(d.bankName), 1)], 10, Yn))), 128))])])
            }
        }
    });
const Jn = ae(Xn, [
        ["__scopeId", "data-v-f10a2e73"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Wallet/Withdraw/upiQuickTypes.vue"]
    ]),
    eo = {
        class: "explain"
    },
    to = {
        key: 0,
        class: "Withdraw__content-paymoney"
    },
    ao = {
        class: "Withdraw__content-paymoney__title"
    },
    no = {
        class: "Withdraw__content-paymoney__money-list"
    },
    oo = ["onClick"],
    so = {
        class: "amount"
    },
    lo = {
        class: "input"
    },
    io = {
        class: "place-div"
    },
    ro = ["placeholder"],
    co = {
        key: 1,
        class: "verify"
    },
    uo = {
        class: "balance bank"
    },
    po = {
        class: "yellow"
    },
    vo = ["value"],
    _o = {
        class: "rightD"
    },
    mo = {
        class: "yellow"
    },
    ho = {
        class: "explain usdt"
    },
    wo = {
        class: "head"
    },
    fo = ["src"],
    yo = {
        key: 0
    },
    go = {
        key: 1
    },
    $o = {
        class: "input"
    },
    ko = {
        class: "place-div"
    },
    bo = ["placeholder"],
    Co = {
        key: 0,
        class: "verify"
    },
    To = {
        key: 1,
        class: "verify"
    },
    No = {
        key: 2,
        class: "input"
    },
    So = ["placeholder"],
    Io = {
        class: "place-div"
    },
    Ao = {
        class: "place-icon"
    },
    Wo = ["src"],
    Bo = {
        class: "balance usdt"
    },
    Uo = {
        class: "yellow"
    },
    Do = ["value"],
    Po = te({
        __name: "withdrawField",
        props: {
            data_NewSetWithdrawal: {
                type: null,
                required: !0
            },
            withdrawalsrule: {
                type: null,
                required: !0
            },
            withdrawalslist: {
                type: Array,
                required: !0
            }
        },
        setup(f, {
            expose: n
        }) {
            const s = f,
                {
                    t: _
                } = me(),
                l = z(() => Re().getDollarSign),
                r = g(0),
                d = z({
                    get() {
                        return r.value != 0 ? r.value : ""
                    },
                    set(P) {
                        r.value = P
                    }
                }),
                o = Ot(s, "data_NewSetWithdrawal"),
                h = z({
                    get() {
                        return o.value.amount != 0 ? o.value.amount : ""
                    },
                    set(P) {
                        o.value.amount = P
                    }
                }),
                {
                    withdrawalTypeslist: w
                } = Oe(),
                a = z(() => {
                    var se;
                    const P = w.value.find(b => b.withdrawID == 2);
                    return P ? P.recommandWithAmount ? (se = P.recommandWithAmount) == null ? void 0 : se.split(",").map(b => Number(b)) : [] : []
                }),
                m = g(null),
                p = P => {
                    m.value = P;
                    const se = a.value[P];
                    h.value = se
                },
                B = P => P >= 1e6 ? (P / 1e6).toFixed(1).replace(/\.0$/, "") + "M" : P >= 1e3 ? (P / 1e3).toFixed(1).replace(/\.0$/, "") + "K" : P + "",
                c = z(() => !!(o.value.amount != 0 && ([2, 27].includes(o.value.type) && o.value.amount % 100 !== 0 || o.value.amount > s.withdrawalsrule.canWithdrawAmount || o.value.amount > s.withdrawalsrule.maxPrice || o.value.amount < s.withdrawalsrule.minPrice || s.withdrawalsrule.amountofCode > 0))),
                D = z(() => {
                    if (o.value.amount != 0) {
                        if ([2, 27].includes(o.value.type) && o.value.amount % 100 !== 0) return _("withdrawAmount");
                        if (s.withdrawalsrule.amountofCode > 0) return _("code128");
                        if (o.value.amount > s.withdrawalsrule.canWithdrawAmount) return _("cashBalanceInsufficient");
                        if (o.value.amount > s.withdrawalsrule.maxPrice || o.value.amount < s.withdrawalsrule.minPrice) return _("wordWithdrawal", [re(s.withdrawalsrule.minPrice), re(s.withdrawalsrule.maxPrice)])
                    }
                }),
                y = z(() => o.value.type === 3 && o.value.amount != 0 && Number(o.value.amount) < 10);

            function A(P) {
                P.keyCode != 46 && (P.keyCode < 48 || P.keyCode > 57) && (P.returnValue = !1)
            }

            function T(P) {
                (P.keyCode < 48 || P.keyCode > 57) && (P.returnValue = !1)
            }

            function S() {
                o.value.amount = Number(o.value.amount.toString().replace(/[^\d.]/g, "").replace(/^\./g, "").replace(/\.{2,}/g, ".").replace(".", "$#$").replace(/\./g, "").replace("$#$", ".")), o.value.amount.toString().length > 11 && (o.value.amount = Number(o.value.amount.toString().slice(0, 11)))
            }

            function q() {
                o.value.amount = Math.floor(s.withdrawalsrule.canWithdrawAmount), o.value.type === 3 && W()
            }

            function N() {
                r.value = Math.floor(r.value)
            }

            function W() {
                if (o.value.amount = Number(o.value.amount.toString().replace(/[^\d.]/g, "").replace(/\.{2,}/g, ".").replace(".", "$#$").replace(/\./g, "").replace("$#$", ".").replace(/^(\-)*(\d+)\.(\d\d).*$/, "$1$2.$3").replace(/^\./g, "")), o.value.amount.toString().length > 11 && (o.value.amount = Number(o.value.amount.toString().slice(0, 11))), o.value.amount > 0) {
                    let P = Number(o.value.amount) / s.withdrawalsrule.uRate;
                    r.value = Math.floor(P * 100) / 100
                } else r.value = 0
            }

            function H() {
                if (r.value.toString().length > 11 && (r.value = Number(r.value.toString().slice(0, 11))), r.value > 0) {
                    let P = r.value * s.withdrawalsrule.uRate;
                    o.value.amount = Math.floor(Math.floor(P * 100) / 100)
                } else o.value.amount = 0
            }
            const ee = z(() => {
                if (!o.value.amount) return 0;
                const {
                    withMinPrice: P = 0,
                    withMaxPrice: se = 0,
                    fee: b
                } = s.withdrawalsrule;
                return b > 0 && P <= o.value.amount && o.value.amount <= se ? o.value.amount - o.value.amount * b : o.value.amount
            });
            return n({
                usdtCount: r,
                data: o,
                showValidate: c,
                showValidateUB: y
            }), (P, se) => {
                const b = R("svg-icon");
                return i(), u(Q, null, [le(e("div", eo, [a.value.length > 0 && o.value.type === 2 && P.withdrawalslist.length > 0 ? (i(), u("div", to, [e("div", ao, [v(b, {
                    name: "saveWallet"
                }), e("p", null, t(P.$t("withdrawalA")), 1)]), e("div", no, [(i(!0), u(Q, null, $e(a.value, (F, Z) => (i(), u("div", {
                    class: oe(["Withdraw__content-paymoney__money-list__item", m.value === Z ? "active" : ""]),
                    key: Z,
                    onClick: M => p(Z)
                }, [e("div", so, t(B(Number(F))), 1)], 10, oo))), 128))])])) : $("v-if", !0), e("div", lo, [e("div", io, t(l.value), 1), le(e("input", {
                    placeholder: P.$t("enterAmount"),
                    onInput: se[0] || (se[0] = F => S()),
                    class: "inp",
                    "onUpdate:modelValue": se[1] || (se[1] = F => h.value = F),
                    onKeypress: se[2] || (se[2] = F => A(F))
                }, null, 40, ro), [
                    [we, h.value]
                ])]), c.value ? (i(), u("div", co, t(D.value), 1)) : $("v-if", !0), e("div", uo, [e("div", null, [e("span", null, [L(t(P.$t("wfDesc1")) + " ", 1), e("h6", po, t(k(re)(P.withdrawalsrule.canWithdrawAmount || 0)), 1)]), e("input", {
                    type: "button",
                    value: P.$t("all"),
                    onClick: q
                }, null, 8, vo)]), e("div", null, [e("span", null, t(P.$t("wfDesc2")), 1), e("div", _o, [e("span", mo, t(k(re)(ee.value)), 1)])])])], 512), [
                    [pt, [1, 2, 27, 6, 8, 5].includes(o.value.type)]
                ]), le(e("div", ho, [e("div", wo, [e("img", {
                    src: k(ge)("wallet/withdrawType", String(o.value.type))
                }, null, 8, fo), o.value.type == 3 ? (i(), u("h1", yo, t(P.$t("selectUSDTNum")), 1)) : $("v-if", !0), o.value.type == 10 ? (i(), u("h1", go, t(P.$t("selectUSDTAmount")), 1)) : $("v-if", !0)]), e("div", $o, [e("div", ko, t(l.value), 1), le(e("input", {
                    type: "number",
                    placeholder: P.$t("enterWithdrawAmount"),
                    onInput: W,
                    class: "inp",
                    "onUpdate:modelValue": se[3] || (se[3] = F => h.value = F),
                    onKeypress: se[4] || (se[4] = F => T(F))
                }, null, 40, bo), [
                    [we, h.value]
                ])]), c.value ? (i(), u("div", Co, t(D.value), 1)) : $("v-if", !0), y.value ? (i(), u("div", To, t(P.$t("wfDesc4")), 1)) : $("v-if", !0), [3].includes(o.value.type) ? (i(), u("div", No, [le(e("input", {
                    type: "number",
                    placeholder: P.$t("enterUSDTAmount"),
                    onInput: H,
                    class: "inp",
                    "onUpdate:modelValue": se[5] || (se[5] = F => d.value = F),
                    onKeypress: se[6] || (se[6] = F => T(F)),
                    onFocus: N
                }, null, 40, So), [
                    [we, d.value]
                ]), e("div", Io, [e("div", Ao, [e("img", {
                    src: k(ge)("wallet/withdrawType", "3")
                }, null, 8, Wo)])])])) : $("v-if", !0), e("div", Bo, [e("div", null, [e("span", null, [L(t(P.$t("wfDesc5")) + " ", 1), e("h6", Uo, t(k(re)(P.withdrawalsrule.canWithdrawAmount || 0)), 1)]), e("input", {
                    type: "button",
                    value: P.$t("all"),
                    onClick: q
                }, null, 8, Do)])])], 512), [
                    [pt, [3, 10].includes(o.value.type)]
                ])], 64)
            }
        }
    });
const Ro = ae(Po, [
        ["__scopeId", "data-v-cb5583fe"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Wallet/Withdraw/withdrawField.vue"]
    ]),
    Oo = {
        key: 0,
        class: "addWithdrawType"
    },
    Mo = ["src"],
    Vo = {
        key: 0,
        class: "addWithdrawType-text"
    },
    Lo = te({
        __name: "AddWithdrawType",
        props: {
            isShowhintTextO: {
                type: Boolean,
                required: !1,
                default: !1
            },
            hintTextO: {
                type: String,
                required: !1,
                default: ""
            },
            type: {
                type: null,
                required: !1,
                default: ""
            }
        },
        setup(f) {
            const n = f,
                s = ve(),
                _ = We(),
                {
                    t: l
                } = me(),
                r = Xe(),
                d = l("addAddr");
            let o = l("paymentMethodRequired");
            const {
                getSelfCustomerServiceLink: h
            } = Lt({
                ServerType: 2
            }), w = z(() => !([3, 10].includes(n.type) && r.getADDUSTD == 0)), a = () => {
                h("addUSTD")
            };

            function m() {
                const B = {
                    1: "Withdraw-AddBankCard",
                    2: "Withdraw-AddUpi",
                    3: "Withdraw-AddUSDT",
                    4: "Withdraw-AddType4",
                    5: "Withdraw-AddPIX",
                    6: "Withdraw-AddWave",
                    8: "Withdraw-AddKbz",
                    10: "Withdraw-AddUSDT"
                };
                s.replace({
                    name: B[n.type],
                    query: {
                        fromV: _.name
                    }
                })
            }
            const p = z(() => ({
                1: l("titleAddBankCard"),
                2: l("addUpi"),
                3: l("addAddr"),
                4: l("addWallet"),
                5: l("upiAddPaymentMethod"),
                6: l("addWaveType"),
                8: l("upiAddPaymentMethod"),
                10: l("addAddr")
            })[n.type]);
            return (B, c) => {
                const D = R("svg-icon");
                return w.value ? (i(), u("div", Oo, [e("div", {
                    class: "addWithdrawType-top",
                    onClick: m
                }, [e("img", {
                    src: k(it)("wallet/withdraw", "add")
                }, null, 8, Mo), e("span", null, t(p.value || k(d)), 1)]), B.isShowhintTextO ? (i(), u("div", Vo, t(B.hintTextO || k(o)), 1)) : $("v-if", !0)])) : (i(), u("div", {
                    key: 1,
                    class: "canNotAdd",
                    onClick: a
                }, [v(D, {
                    name: "customer_b",
                    class: "forgetbg"
                }), L(" " + t(B.$t("contactServicer") + B.$t("titleAddUSDTAddr")), 1)]))
            }
        }
    });
const ct = ae(Lo, [
        ["__scopeId", "data-v-ef5c8333"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Wallet/Withdraw/AddWithdrawType.vue"]
    ]),
    jo = {
        class: "Recharge__container-intro"
    },
    qo = {
        class: "br"
    },
    Fo = ["innerHTML"],
    zo = {
        class: "red"
    },
    Eo = {
        class: "red"
    },
    xo = {
        class: "red"
    },
    Ho = {
        key: 0
    },
    Ko = ["innerHTML"],
    Zo = {
        key: 0
    },
    Go = ["innerHTML"],
    Qo = ["innerHTML"],
    Yo = ["innerHTML"],
    Xo = ["innerHTML"],
    Jo = ["innerHTML"],
    es = ["innerHTML"],
    ts = te({
        __name: "InstructionsW",
        props: {
            withdrawalsrule: {
                type: null,
                required: !0
            },
            withdrawType: {
                type: null,
                required: !1
            },
            award: {
                type: null,
                required: !1
            },
            name: {
                type: null,
                required: !1
            }
        },
        setup(f) {
            return (n, s) => {
                var _, l, r, d, o, h, w, a, m, p, B, c;
                return i(), u("div", jo, [e("div", qo, [n.withdrawType == 21 ? (i(), u(Q, {
                    key: 0
                }, [e("p", null, t(n.$t("arWTip1", [n.name])), 1), e("p", null, t(n.$t("arWTip2", [n.name])), 1)], 64)) : $("v-if", !0), [1, 2, 3, 4, 5, 6, 8, 10, 20, 21, 27].includes(n.withdrawType) ? (i(), u(Q, {
                    key: 1
                }, [e("p", {
                    innerHTML: n.$t("instructionDes", [k(re)((_ = n.withdrawalsrule) == null ? void 0 : _.amountofCode)])
                }, null, 8, Fo), e("p", null, [L(t(n.$t("instructionTxt6")) + " ", 1), e("span", zo, t((l = n.withdrawalsrule) == null ? void 0 : l.startTime) + "-" + t((r = n.withdrawalsrule) == null ? void 0 : r.endTime), 1)]), e("p", null, [L(t(n.$t("instructionTxt7")), 1), e("span", Eo, t((d = n.withdrawalsrule) == null ? void 0 : d.withdrawRemainingCount), 1)]), e("p", null, [L(t(n.$t("instructionTxt8")) + " ", 1), e("span", xo, t(k(re)((o = n.withdrawalsrule) == null ? void 0 : o.minPrice)) + "-" + t(k(re)((h = n.withdrawalsrule) == null ? void 0 : h.maxPrice)), 1)])], 64)) : $("v-if", !0), [3, 10].includes(n.withdrawType) ? (i(), u(Q, {
                    key: 2
                }, [e("p", null, t(n.$t("instructionTxt10")), 1), e("p", null, t(n.$t("instructionTxt11")), 1)], 64)) : $("v-if", !0), n.withdrawType == 4 ? (i(), u(Q, {
                    key: 3
                }, [Number(n.award) ? (i(), u("div", Ho, [e("p", {
                    innerHTML: n.$t("c2cFTip1", [n.name, n.award * 100 || 0])
                }, null, 8, Ko)])) : $("v-if", !0)], 64)) : $("v-if", !0), n.withdrawType == 20 ? (i(), u(Q, {
                    key: 4
                }, [Number(n.award) ? (i(), u("div", Zo, [e("p", {
                    innerHTML: n.$t("c2cFTip1", [n.name, n.award * 100 || 0])
                }, null, 8, Go)])) : $("v-if", !0), e("div", null, [e("p", {
                    innerHTML: n.$t("c2cFTip4")
                }, null, 8, Qo)]), e("div", null, [e("p", {
                    innerHTML: n.$t("c2cFTip2", [((w = n.withdrawalsrule) == null ? void 0 : w.c2cUnitAmount) || 100])
                }, null, 8, Yo)]), e("div", null, [e("p", {
                    innerHTML: n.$t("c2cFTip3")
                }, null, 8, Xo)])], 64)) : $("v-if", !0), n.withdrawType != 21 ? (i(), u(Q, {
                    key: 5
                }, [(a = n.withdrawalsrule) != null && a.fee ? (i(), u(Q, {
                    key: 0
                }, [((m = n.withdrawalsrule) == null ? void 0 : m.withMinPrice) + ((p = n.withdrawalsrule) == null ? void 0 : p.withMaxPrice) ? (i(), u("p", {
                    key: 0,
                    innerHTML: n.$t("sxf", [k(re)((B = n.withdrawalsrule) == null ? void 0 : B.withMinPrice), k(re)((c = n.withdrawalsrule) == null ? void 0 : c.withMaxPrice)])
                }, null, 8, Jo)) : $("v-if", !0), e("p", {
                    innerHTML: n.$t("sxf1", [Math.floor(n.withdrawalsrule.fee * 1e4 / 100).toFixed(2)])
                }, null, 8, es)], 64)) : $("v-if", !0), e("p", null, t(n.$t("withdrwsTip5")), 1), e("p", null, t(n.$t("withdrwsTip6")), 1)], 64)) : $("v-if", !0)])])
            }
        }
    });
const ut = ae(ts, [
        ["__scopeId", "data-v-76eb7f31"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Wallet/Withdraw/InstructionsW.vue"]
    ]),
    Qe = f => (Ie("data-v-391308ac"), f = f(), Ae(), f),
    as = {
        class: "c2cConfirm"
    },
    ns = Qe(() => e("p", null, [L("*You must click "), e("span", null, "【Confirm Receipt】")], -1)),
    os = Qe(() => e("p", null, "*After receiving the transfer, go to order details and click 【Confirm Receipt】to receive the reward.", -1)),
    ss = Qe(() => e("h6", null, [L("How to "), e("span", null, "【Confirm Receipt】")], -1)),
    ls = {
        class: "imgBox"
    },
    is = {
        class: "box"
    },
    rs = Qe(() => e("div", null, [e("h6", null, "01、"), L("Open my withdrawal record")], -1)),
    ds = {
        class: "box"
    },
    cs = Qe(() => e("div", null, "02、Select New-UPI Click Order", -1)),
    us = {
        class: "box"
    },
    ps = Qe(() => e("div", null, "03、Click to Money received", -1)),
    vs = {
        class: "box"
    },
    _s = Qe(() => e("div", null, "04、Complete the order and get rewards", -1)),
    ms = Qe(() => e("span", null, "[Money received]", -1)),
    hs = te({
        __name: "c2cConfirm",
        props: {
            showC2c: {
                type: Boolean,
                default: !1,
                required: !0
            }
        },
        emits: ["update:showC2c"],
        setup(f, {
            emit: n
        }) {
            const s = f,
                {
                    showC2c: _
                } = ht(s, n),
                l = g(!1);

            function r() {
                if (!l.value) return E({
                    message: "Please read the process and check the box to agree",
                    wordBreak: "break-word"
                });
                localStorage.setItem("isC2cCheck", "1"), _.value = !1
            }
            return _e(() => {
                localStorage.getItem("isC2cCheck") != null && (l.value = localStorage.getItem("isC2cCheck") == "1")
            }), (d, o) => {
                const h = R("van-checkbox"),
                    w = Fe("lazy");
                return i(), u("div", as, [ns, os, ss, e("div", ls, [e("div", is, [rs, le(e("img", null, null, 512), [
                    [w, k(ge)("wallet/withdraw/c2c", "1")]
                ])]), e("div", ds, [cs, le(e("img", null, null, 512), [
                    [w, k(ge)("wallet/withdraw/c2c", "2")]
                ])]), e("div", us, [ps, le(e("img", null, null, 512), [
                    [w, k(ge)("wallet/withdraw/c2c", "3")]
                ])]), e("div", vs, [_s, le(e("img", null, null, 512), [
                    [w, k(ge)("wallet/withdraw/c2c", "4")]
                ])])]), v(h, {
                    modelValue: l.value,
                    "onUpdate:modelValue": o[0] || (o[0] = a => l.value = a)
                }, {
                    default: G(() => [L("I already understand the process and agree to come back and click "), ms]),
                    _: 1
                }, 8, ["modelValue"]), e("div", {
                    class: oe(["btn", {
                        active: l.value
                    }]),
                    onClick: r
                }, "confirm", 2)])
            }
        }
    });
const ws = ae(hs, [
        ["__scopeId", "data-v-391308ac"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Wallet/Withdraw/c2cConfirm.vue"]
    ]),
    fs = {
        class: "c2cWithdraw__C"
    },
    ys = {
        class: "c2cWithdraw__C-input"
    },
    gs = {
        class: "place-div"
    },
    $s = {
        class: "unit"
    },
    ks = {
        key: 0,
        class: "verify"
    },
    bs = {
        class: "can-withdraw"
    },
    Cs = {
        class: "c2cWithdraw__C-tip"
    },
    Ts = {
        class: "c2cWithdraw__C-tip-l"
    },
    Ns = {
        class: "c2cWithdraw__C-tip-r"
    },
    Ss = {
        class: "c2cWithdraw__T"
    },
    Is = {
        class: "c2cWithdraw__T-h"
    },
    As = 20,
    Ws = te({
        __name: "c2cField",
        props: {
            c2crule: {
                type: null,
                required: !0
            },
            c2cAward: {
                type: null,
                required: !0
            },
            c2cName: {
                type: String,
                required: !0
            }
        },
        emits: ["setc2cAmount"],
        setup(f, {
            emit: n
        }) {
            const s = f,
                {
                    t: _
                } = me(),
                l = g(0),
                r = z(() => Re().getDollarSign),
                d = z(() => Number(l.value) ? Number(l.value) * (s.c2crule.c2cUnitAmount || 100) : 0),
                o = z(() => d.value * s.c2cAward),
                h = () => {
                    const m = Math.floor(s.c2crule.canWithdrawAmount / 100),
                        p = Math.floor(s.c2crule.maxPrice / 100);
                    l.value = m > p ? p : m
                },
                w = m => {
                    n("setc2cAmount", m * (s.c2crule.c2cUnitAmount || 100))
                },
                a = z(() => {
                    if (d.value != 0) {
                        if (d.value > s.c2crule.canWithdrawAmount) return console.log("1", d.value, s.c2crule.canWithdrawAmount), _("cashBalanceInsufficient");
                        if (d.value > s.c2crule.maxPrice || d.value < s.c2crule.minPrice) return console.log("0"), _("wordWithdrawal", [re(s.c2crule.minPrice), re(s.c2crule.maxPrice)])
                    }
                    return ""
                });
            return _e(() => {}), (m, p) => {
                var D;
                const B = R("van-field"),
                    c = R("svg-icon");
                return i(), u(Q, null, [e("div", fs, [e("div", ys, [e("div", gs, t(r.value), 1), v(B, {
                    modelValue: l.value,
                    "onUpdate:modelValue": [p[0] || (p[0] = y => l.value = y), w],
                    modelModifiers: {
                        number: !0
                    },
                    type: "digit",
                    placeholder: m.$t("plsEnterQuantity"),
                    class: "amount-input"
                }, null, 8, ["modelValue", "placeholder"]), e("div", $s, t(((D = m.c2crule.c2cUnitAmount) == null ? void 0 : D.toString().substring(1)) || "00"), 1)]), a.value ? (i(), u("div", ks, t(a.value), 1)) : $("v-if", !0), e("div", bs, [L(t(m.$t("wfDesc1")) + " " + t(k(re)(m.c2crule.canWithdrawAmount || 0)) + " ", 1), e("div", {
                    onClick: h
                }, t(m.$t("all")), 1)]), e("div", Cs, [e("div", Ts, [e("div", null, t(m.$t("wfDesc2")), 1), e("div", null, t(m.$t("savedForYou")), 1)]), e("div", Ns, [e("div", null, t(k(re)(d.value)), 1), e("div", null, t(k(re)(o.value)), 1)])]), tt(m.$slots, "default", {}, void 0, !0)]), e("div", Ss, [e("div", Is, [v(c, {
                    name: "shuoming"
                }), L(" " + t(m.$t("withdrawalInstructions")), 1)]), v(ut, {
                    withdrawType: As,
                    withdrawalsrule: m.c2crule,
                    award: m.c2cAward,
                    name: m.c2cName
                }, null, 8, ["withdrawalsrule", "award", "name"])])], 64)
            }
        }
    });
const Bs = ae(Ws, [
        ["__scopeId", "data-v-472a2df8"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Wallet/Withdraw/c2cField.vue"]
    ]),
    Us = {
        class: "title"
    },
    Ds = {
        class: "name"
    },
    Ps = te({
        __name: "c2cUpi",
        props: {
            withdrawalslist: {
                type: Array,
                default: () => []
            },
            withdrawalType: {
                type: Number,
                default: 2
            },
            bid: {
                default: -0
            },
            bankCode: {
                type: String,
                default: ""
            }
        },
        setup(f) {
            const n = f,
                s = We(),
                _ = ve(),
                l = z(() => n.withdrawalslist.find(d => d.bid == n.bid)),
                r = (d = {}) => {
                    const o = n.withdrawalType == 2 ? "Withdraw-Upi" : "Withdraw-FastUpi";
                    _.replace({
                        name: o,
                        query: {
                            bid: (d == null ? void 0 : d.bid) || "",
                            fromV: s.name,
                            bankCode: n.bankCode || ""
                        }
                    })
                };
            return (d, o) => {
                const h = R("svg-icon"),
                    w = R("van-icon");
                return i(), u("div", {
                    class: oe(["c2cUpi", {
                        noUpi: !l.value
                    }]),
                    onClick: o[0] || (o[0] = a => r(l.value))
                }, [l.value ? (i(), u(Q, {
                    key: 0
                }, [e("div", Us, [v(h, {
                    name: l.value.bankCode || "upi"
                }, null, 8, ["name"]), e("span", null, t(k(Ye)(l.value.bankCode) || l.value.upiName), 1)]), e("div", Ds, t(l.value.upiAccount), 1), v(w, {
                    name: "arrow",
                    class: "right-icon",
                    size: "12"
                })], 64)) : (i(), u(Q, {
                    key: 1
                }, [L(t(d.$t("addUpi")), 1)], 64))], 2)
            }
        }
    });
const Dt = ae(Ps, [
        ["__scopeId", "data-v-fe54ed07"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Wallet/Withdraw/c2cUpi.vue"]
    ]),
    Rs = f => (Ie("data-v-15989e8c"), f = f(), Ae(), f),
    Os = ["onClick"],
    Ms = {
        class: "c2cRecord__C-item-h"
    },
    Vs = {
        class: "title"
    },
    Ls = {
        key: 0
    },
    js = {
        key: 1
    },
    qs = {
        class: "c2cRecord__C-item-a"
    },
    Fs = {
        class: "title"
    },
    zs = {
        class: "c2cRecord__C-item-u"
    },
    Es = Rs(() => e("span", {
        class: "title"
    }, "UTR", -1)),
    xs = {
        class: "c2cRecord__C-item-t"
    },
    Hs = {
        class: "title"
    },
    Ks = {
        class: "c2cRecord__C-item-id"
    },
    Zs = {
        class: "title"
    },
    Gs = te({
        __name: "c2cRecordList",
        props: {
            list: {
                type: Array,
                required: !0
            }
        },
        setup(f) {
            const n = f,
                {
                    t: s
                } = me(),
                _ = ve(),
                l = [s("c2cState0"), s("c2cState1"), s("c2cState2"), s("c2cState3"), s("c2cState4"), s("c2cTip9"), s("c2cState6"), s("c2cState7"), s("c2cState8"), s("c2cState9"), s("c2cState10"), s("c2cState11"), s("c2cState11"), s("c2cState13"), s("c2cState14")],
                r = g(null),
                d = g(0),
                o = g("00:00"),
                h = g("00:00"),
                w = g(null),
                a = g(null),
                m = (D, y) => {
                    localStorage.setItem("c2cOrderNo", D), _.push({
                        name: "Withdraw-C2cDetail",
                        query: {
                            order: D,
                            state: y
                        }
                    })
                };
            je(() => n.list, D => {
                if (r.value = D.findIndex(A => A.state === 1), r.value != -1) {
                    const A = D[r.value].serviceTime.replace(/-/g, "/"),
                        T = D[r.value].confrimEndTime.replace(/-/g, "/");
                    d.value = new Date(T).getTime() - new Date(A).getTime(), d.value > 0 ? (clearInterval(w.value), B()) : o.value = "00:00"
                } else o.value = "00:00";
                let y = D.find(A => A.state === 11 || A.state === 12);
                if (y) {
                    const A = y.auditEndTime.replace(/-/g, "/"),
                        T = y.serviceTime.replace(/-/g, "/");
                    d.value = new Date(T).getTime() - new Date(A).getTime(), clearInterval(a.value), c()
                } else h.value = "00:00"
            });
            const p = D => {
                const y = Math.floor(D / 36e5),
                    A = Math.floor((D - y * 36e5) / 6e4),
                    T = Math.floor((D - y * 36e5 - A * 6e4) / 1e3);
                return console.log("hours", y), `${y?y.toString().padStart(2,"0")+":":""}${A.toString().padStart(2,"0")}:${T.toString().padStart(2,"0")}`
            };

            function B() {
                w.value = setInterval(() => {
                    d.value -= 1e3, o.value = p(d.value), d.value <= 0 && clearInterval(w.value)
                }, 1e3)
            }

            function c() {
                a.value = setInterval(() => {
                    d.value += 1e3, h.value = p(d.value)
                }, 1e3)
            }
            return wt(() => {
                clearInterval(w.value), clearInterval(a.value)
            }), (D, y) => {
                const A = R("van-icon"),
                    T = R("svg-icon");
                return i(!0), u(Q, null, $e(D.list, (S, q) => (i(), u("div", {
                    key: q,
                    class: "c2cRecord__C-item",
                    onClick: N => m(S.orderNo, S.state)
                }, [e("div", Ms, [e("div", Vs, t(D.$t("withdraw")), 1), e("div", {
                    class: oe(["state" + S.state])
                }, [L(t(l[S.state]) + " ", 1), S.state === 1 ? (i(), u("span", Ls, t(o.value), 1)) : $("v-if", !0), [11, 12].includes(S.state) ? (i(), u("span", js, ": " + t(h.value), 1)) : $("v-if", !0), S.state != 2 ? (i(), ye(A, {
                    key: 2,
                    name: "arrow",
                    size: "14"
                })) : $("v-if", !0)], 2)]), e("div", qs, [e("span", Fs, t(D.$t("amount")), 1), L(" " + t(k(re)(S.orderAmount)), 1)]), e("div", zs, [Es, e("span", null, [L(t(S.transactionNo), 1), v(T, {
                    name: "copy",
                    onClick: Wt(N => k(Ke)(S.transactionNo), ["stop"])
                }, null, 8, ["onClick"])])]), e("div", xs, [e("span", Hs, t(D.$t("time")), 1), L(t(S.createTime), 1)]), e("div", Ks, [e("span", Zs, t(D.$t("orderNo")), 1), e("span", null, [L(t(S.orderNo), 1), v(T, {
                    name: "copy",
                    onClick: Wt(N => k(Ke)(S.orderNo), ["stop"])
                }, null, 8, ["onClick"])])])], 8, Os))), 128)
            }
        }
    });
const Qs = ae(Gs, [
        ["__scopeId", "data-v-15989e8c"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Wallet/Withdraw/c2cRecordList.vue"]
    ]),
    Ys = {
        class: "c2cRecord__C"
    },
    Xs = {
        class: "c2cRecord__C-head"
    },
    Js = {
        class: "c2cRecord__C-body"
    },
    el = te({
        __name: "c2cRecord",
        setup(f, {
            expose: n
        }) {
            const s = ve(),
                _ = g(),
                l = g({
                    startDate: "",
                    endDate: "",
                    type: -1,
                    state: -1,
                    category: -1
                }),
                r = g([]),
                d = () => {
                    s.push({
                        name: "WithdrawHistory"
                    })
                };
            return n({
                resetRefresh: () => {
                    _.value.resetRefresh()
                }
            }), (h, w) => (i(), u("div", Ys, [e("div", Xs, t(h.$t("c2CWithdrawalRecord")), 1), e("div", Js, [v(en, {
                list: r.value,
                "onUpdate:list": w[0] || (w[0] = a => r.value = a),
                "page-query": l.value,
                "onUpdate:pageQuery": w[1] || (w[1] = a => l.value = a),
                api: k(Aa),
                distance: 100,
                ref_key: "listRef",
                ref: _,
                "is-auto-load": !0,
                showNoM: !1
            }, {
                content: G(() => [v(Qs, {
                    list: r.value
                }, null, 8, ["list"])]),
                _: 1
            }, 8, ["list", "page-query", "api"])]), e("div", {
                class: "c2cRecord__C-allrecord",
                onClick: d
            }, t(h.$t("allRecords")), 1)]))
        }
    });
const tl = ae(el, [
        ["__scopeId", "data-v-824a4891"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Wallet/Withdraw/c2cRecord.vue"]
    ]),
    al = {
        class: "WC4__C"
    },
    nl = {
        class: "WC4__C-input"
    },
    ol = {
        class: "place-div"
    },
    sl = {
        key: 0,
        class: "verify"
    },
    ll = {
        class: "can-withdraw"
    },
    il = {
        class: "amount"
    },
    rl = {
        class: "num"
    },
    dl = 4,
    cl = te({
        __name: "wC4Field",
        props: {
            rule: {
                type: null,
                required: !0
            },
            award: {
                type: null,
                required: !0
            },
            name: {
                type: String,
                required: !0
            },
            wtype: {
                type: Number,
                required: !0
            }
        },
        emits: ["setc2cAmount"],
        setup(f, {
            emit: n
        }) {
            const s = f,
                {
                    t: _
                } = me(),
                l = g(0),
                r = z(() => Re().getDollarSign);
            je(() => s.wtype, a => {
                console.log("1232"), l.value = 0
            });
            const d = z(() => {
                    if (!l.value) return 0;
                    const {
                        withMinPrice: a = 0,
                        withMaxPrice: m = 0,
                        fee: p
                    } = s.rule;
                    return p > 0 && a <= l.value && l.value <= m ? l.value - l.value * p : l.value
                }),
                o = () => {
                    const a = s.rule.canWithdrawAmount,
                        m = s.rule.maxPrice;
                    l.value = a > m ? m : a
                },
                h = a => {
                    n("setc2cAmount", a)
                },
                w = z(() => {
                    if (l.value != 0) {
                        if (l.value > s.rule.canWithdrawAmount) return _("cashBalanceInsufficient");
                        if (l.value > s.rule.maxPrice || l.value < s.rule.minPrice) return _("wordWithdrawal", [re(s.rule.minPrice), re(s.rule.maxPrice)])
                    }
                    return ""
                });
            return _e(() => {}), (a, m) => {
                const p = R("van-field");
                return i(), u("div", al, [e("div", nl, [e("div", ol, t(r.value), 1), v(p, {
                    modelValue: l.value,
                    "onUpdate:modelValue": [m[0] || (m[0] = B => l.value = B), h],
                    modelModifiers: {
                        number: !0
                    },
                    type: "digit",
                    placeholder: a.$t("plsEnterQuantity"),
                    class: "amount-input"
                }, null, 8, ["modelValue", "placeholder"])]), w.value ? (i(), u("div", sl, t(w.value), 1)) : $("v-if", !0), e("div", ll, [L(t(a.$t("wfDesc1")) + " " + t(k(re)(a.rule.canWithdrawAmount || 0)) + " ", 1), e("div", {
                    onClick: o
                }, t(a.$t("all")), 1)]), e("div", il, [e("div", null, t(a.$t("wfDesc2")), 1), e("div", rl, t(k(re)(d.value)), 1)]), tt(a.$slots, "default", {}, void 0, !0), v(ut, {
                    withdrawType: dl,
                    withdrawalsrule: a.rule,
                    award: a.award,
                    name: a.name
                }, null, 8, ["withdrawalsrule", "award", "name"])])
            }
        }
    });
const ul = ae(cl, [
        ["__scopeId", "data-v-81d3a4d3"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Wallet/Withdraw/wC4Field.vue"]
    ]),
    pl = {
        class: "name"
    },
    vl = {
        class: "title"
    },
    _l = {
        class: "name"
    },
    ml = te({
        __name: "wC4Id",
        props: {
            withdrawalslist: {
                type: Array,
                default: () => []
            },
            bid: {
                default: -0
            },
            withdrawType: {
                default: 4
            },
            name: {
                default: ""
            }
        },
        setup(f) {
            const n = f,
                s = We(),
                _ = ve(),
                l = z(() => n.withdrawalslist.find(o => o.bid == n.bid) || {}),
                r = z(() => n.withdrawalslist.length > 0 ? n.withdrawalslist[0] : {}),
                d = o => {
                    if (n.withdrawType === 22) n.bid || _.replace({
                        name: "Withdraw-AddRsnPay",
                        query: {
                            Type4name: n.name
                        }
                    });
                    else {
                        if ([23, 24].includes(n.withdrawType) && n.withdrawalslist.length) return;
                        _.replace({
                            name: "Withdraw-Type4",
                            query: {
                                bid: o,
                                fromV: s.name,
                                Type4name: n.name,
                                withdrawType: n.withdrawType
                            }
                        })
                    }
                };
            return _e(() => {}), (o, h) => {
                const w = R("van-icon");
                return [4, 23, 24].includes(f.withdrawType) ? (i(), u("div", {
                    key: 0,
                    class: oe(["wC4Id", {
                        noUpi: !f.withdrawalslist.length
                    }]),
                    onClick: h[0] || (h[0] = a => d(l.value.bid))
                }, [f.withdrawalslist.length ? (i(), u(Q, {
                    key: 0
                }, [e("div", {
                    class: oe(["title", `${l.value.walletName}`])
                }, t(l.value.walletName), 3), e("div", pl, t(l.value.mobileNO), 1), v(w, {
                    name: "arrow",
                    class: "right-icon",
                    size: "12"
                })], 64)) : (i(), u(Q, {
                    key: 1
                }, [L(t(o.$t("addto")), 1)], 64))], 2)) : (i(), u("div", {
                    key: 1,
                    class: oe(["wC4Id rnsData", {
                        noUpi: !f.withdrawalslist.length
                    }]),
                    onClick: h[1] || (h[1] = a => d(r.value.bid))
                }, [f.withdrawalslist.length ? (i(), u(Q, {
                    key: 0
                }, [e("div", vl, t(r.value.bankName), 1), e("div", _l, t(r.value.mobileNo), 1)], 64)) : (i(), u(Q, {
                    key: 1
                }, [L(t(o.$t("addto")), 1)], 64))], 2))
            }
        }
    });
const hl = ae(ml, [
        ["__scopeId", "data-v-8fab5987"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Wallet/Withdraw/wC4Id.vue"]
    ]),
    wl = f => (Ie("data-v-b6d0c70a"), f = f(), Ae(), f),
    fl = {
        class: "arCard"
    },
    yl = {
        class: "left"
    },
    gl = ["src"],
    $l = {
        key: 0,
        class: "tip"
    },
    kl = {
        class: "tit"
    },
    bl = {
        class: "wallet_amount"
    },
    Cl = wl(() => e("em", null, "rsn", -1)),
    Tl = te({
        __name: "RsnType",
        props: {
            withdrawalslist: {
                type: Array,
                default: () => []
            },
            currentType: {
                type: Object,
                default: {
                    withBeforeImgUrl: ""
                }
            },
            rsnInfo: {
                type: Object,
                default: {
                    balance: 0,
                    walletActivationStatus: 0,
                    walletAddress: ""
                }
            },
            bid: {
                default: -0
            },
            withdrawType: {
                default: 4
            },
            name: {
                default: ""
            }
        },
        emits: ["getRnsTypeInfo"],
        setup(f, {
            emit: n
        }) {
            const s = f,
                {
                    goActive: _,
                    goWallet: l
                } = jt(),
                r = () => {
                    s.rsnInfo.walletActivationStatus === 0 ? _("wallet/recharge", "RSN") : l("wallet/recharge", "RSN")
                };
            return _e(() => {
                n("getRnsTypeInfo")
            }), (d, o) => {
                var h, w, a;
                return i(), u("div", fl, [e("div", yl, [e("img", {
                    src: (h = f.currentType) == null ? void 0 : h.withBeforeImgUrl
                }, null, 8, gl), e("div", null, [((w = f.rsnInfo) == null ? void 0 : w.walletActivationStatus) === 0 ? (i(), u("div", $l, t(d.$t("rnsNoActive")), 1)) : (i(), u(Q, {
                    key: 1
                }, [e("div", kl, t(d.$t("RSNTip")), 1), e("div", bl, [e("em", null, t(d.$t("balance")) + ":", 1), L(t(((a = f.rsnInfo) == null ? void 0 : a.balance) || 0) + " ", 1), Cl])], 64))])]), e("div", {
                    class: "right",
                    onClick: r
                }, t(f.rsnInfo.walletActivationStatus === 0 ? d.$t("RNSActive") : d.$t("comminWallet")), 1)])
            }
        }
    });
const Nl = ae(Tl, [
        ["__scopeId", "data-v-b6d0c70a"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Wallet/Withdraw/RsnType.vue"]
    ]),
    Sl = {
        class: "c2cWithdraw__C"
    },
    Il = {
        class: "head"
    },
    Al = {
        class: "c2cWithdraw__C-input"
    },
    Wl = {
        class: "place-div"
    },
    Bl = {
        key: 0,
        class: "verify"
    },
    Ul = {
        class: "can-withdraw"
    },
    Dl = {
        class: "c2cWithdraw__C-tip"
    },
    Pl = {
        class: "c2cWithdraw__C-tip-l"
    },
    Rl = {
        class: "c2cWithdraw__C-tip-r"
    },
    Ol = {
        class: "c2cWithdraw__T"
    },
    Ml = {
        class: "c2cWithdraw__T-h"
    },
    Pt = 21,
    Vl = te({
        __name: "arField",
        setup(f, {
            expose: n
        }) {
            const {
                withdrawalsrule: s,
                withdrawalTypeslist: _,
                setc2cAmount: l
            } = Oe(), {
                t: r
            } = me(), d = g(0), o = z(() => Re().getDollarSign), h = z(() => Number(d.value) ? Number(d.value) : 0);
            z(() => {
                var B;
                const p = _.value.find(c => c.withdrawID == Pt);
                return p ? p.recommandWithAmount ? (B = p.recommandWithAmount) == null ? void 0 : B.split(",").map(c => Number(c)) : [] : []
            }), g(null);
            const w = () => {
                    const p = Math.floor(s.value.canWithdrawAmount),
                        B = Math.floor(s.value.maxPrice);
                    d.value = p > B ? B : p
                },
                a = p => {
                    l(p)
                },
                m = z(() => {
                    if (h.value != 0) {
                        if (h.value > s.value.canWithdrawAmount) return r("cashBalanceInsufficient");
                        if (h.value > s.value.maxPrice || h.value < s.value.minPrice) return r("wordWithdrawal", [re(s.value.minPrice), re(s.value.maxPrice)])
                    }
                    return ""
                });
            return n({
                validateTxt: m
            }), (p, B) => {
                var y;
                const c = R("svg-icon"),
                    D = R("van-field");
                return i(), u(Q, null, [e("div", Sl, [e("div", Il, [v(c, {
                    name: "saveWallet"
                }), L(" " + t(p.$t("enterA")), 1)]), $('		<div class="Withdraw__content-paymoney" v-if="quickList.length > 0">'), $('			<div class="Withdraw__content-paymoney__money-list">'), $("				<div"), $('					class="Withdraw__content-paymoney__money-list__item"'), $(`					:class="currentQuickIndex === index ? 'active' : ''"`), $('					v-for="(item, index) in quickList"'), $('					:key="index"'), $('					@click="handleQuickSelect(index)"'), $("				>"), $('					<div class="amount" >'), $("						{{formatNum(Number(item))}}"), $("					</div>"), $("				</div>"), $("			</div>"), $("		</div>"), e("div", Al, [e("div", Wl, t(o.value), 1), v(D, {
                    modelValue: d.value,
                    "onUpdate:modelValue": [B[0] || (B[0] = A => d.value = A), a],
                    modelModifiers: {
                        number: !0
                    },
                    type: "digit",
                    placeholder: p.$t("plsEnterQuantity"),
                    class: "amount-input"
                }, null, 8, ["modelValue", "placeholder"]), e("div", {
                    class: "all",
                    onClick: w
                }, t(p.$t("all")), 1)]), m.value ? (i(), u("div", Bl, t(m.value), 1)) : $("v-if", !0), e("div", Ul, t(p.$t("wfDesc1")) + " " + t(k(re)(k(s).canWithdrawAmount || 0)), 1), e("div", Dl, [e("div", Pl, [e("div", null, t(p.$t("wfDesc2")), 1)]), e("div", Rl, [e("div", null, t(k(re)(h.value)), 1)])]), tt(p.$slots, "default", {}, void 0, !0)]), e("div", Ol, [e("div", Ml, [v(c, {
                    name: "shuoming"
                }), L(t(p.$t("withdrawalInstructions")), 1)]), v(ut, {
                    withdrawType: Pt,
                    withdrawalsrule: k(s),
                    name: ((y = k(_).find(A => A.withdrawID == 21)) == null ? void 0 : y.name) || ""
                }, null, 8, ["withdrawalsrule", "name"])])], 64)
            }
        }
    });
const Ll = ae(Vl, [
        ["__scopeId", "data-v-7dcfb9e1"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Wallet/Withdraw/Ar/arField.vue"]
    ]),
    jl = {
        class: "arType"
    },
    ql = {
        class: "left"
    },
    Fl = {
        class: "right"
    },
    zl = {
        key: 0,
        class: "arCard"
    },
    El = {
        class: "left"
    },
    xl = ["src"],
    Hl = {
        class: "amount"
    },
    Kl = {
        class: "recycleBtnD c2c"
    },
    Zl = te({
        __name: "card",
        emits: ["onShowPwdD"],
        setup(f, {
            expose: n,
            emit: s
        }) {
            const {
                data_NewSetWithdrawalH: _
            } = Oe(), {
                getInfo: l,
                arWallet: r,
                goWallet: d,
                onTradRule: o
            } = jt(), h = g(), w = z(() => {
                var m, p;
                if ([21].includes(_.value.type) && _.value.amount > 0) return !(_.value.amount < 1 || ((m = h.value) == null ? void 0 : m.validateTxt.length) > 0 || _.value.bid == 0 || ((p = r.value) == null ? void 0 : p.walletActivationStatus) != 1)
            });
            return _e(() => {
                l()
            }), n({
                isActiveC: w
            }), (a, m) => {
                var c, D;
                const p = R("svg-icon"),
                    B = R("van-icon");
                return i(), u("div", jl, [e("div", {
                    class: "rule",
                    onClick: m[0] || (m[0] = y => k(o)())
                }, [e("div", ql, [v(p, {
                    name: "arpay1"
                }), e("p", null, t(a.$t("arbTip1")), 1)]), e("div", Fl, [L(t(a.$t("checkOver")), 1), v(B, {
                    name: "arrow"
                })])]), ((c = k(r)) == null ? void 0 : c.walletActivationStatus) == 1 ? (i(), u(Q, {
                    key: 0
                }, [
                    [21].includes(k(_).type) ? (i(), u("div", zl, [e("div", El, [e("img", {
                        src: k(ge)("wallet/withdrawType", `${k(_).type}`)
                    }, null, 8, xl), e("p", null, [e("span", null, t(a.$t("arbTip13")), 1), e("span", Hl, t(((D = k(r)) == null ? void 0 : D.balance) || 0) + " ARB", 1)])]), e("div", {
                        class: "right",
                        onClick: m[1] || (m[1] = y => k(d)("wallet/withdraw"))
                    }, t(a.$t("comminWallet")), 1)])) : $("v-if", !0), v(Ll, {
                        ref_key: "arFieldRef",
                        ref: h
                    }, {
                        default: G(() => [e("div", Kl, [e("button", {
                            class: oe(["recycleBtn", {
                                active: w.value
                            }]),
                            onClick: m[2] || (m[2] = () => {
                                s("onShowPwdD")
                            })
                        }, t(a.$t("withdraw")), 3)])]),
                        _: 1
                    }, 512), v(mt)
                ], 64)) : (i(), ye(tn, {
                    key: 1,
                    pageType: "wallet/Withdraw"
                }))])
            }
        }
    });
const Gl = ae(Zl, [
        ["__scopeId", "data-v-69845b27"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Wallet/Withdraw/Ar/card.vue"]
    ]),
    Ql = {
        class: "noRightTimeDialog"
    },
    Yl = {
        class: "fail"
    },
    Xl = {
        class: "van-dialog__content-title title1"
    },
    Jl = {
        class: "van-dialog__content-note"
    },
    ei = {
        class: "red"
    },
    ti = te({
        __name: "noRightTimeDialog",
        setup(f) {
            const {
                withdrawalsrule: n
            } = Oe(), s = z(() => n.value ? n.value.startTime : "00:00"), _ = z(() => n.value ? n.value.endTime : "23:59");
            return (l, r) => {
                const d = Fe("lazy");
                return i(), u("div", Ql, [le(e("img", Yl, null, 512), [
                    [d, k(ge)("wallet", "tip")]
                ]), e("div", Xl, t(l.$t("noRightTime")), 1), e("div", Jl, [e("p", null, [L(t(l.$t("wTimeInterval")), 1), e("span", ei, t(s.value) + "-" + t(_.value), 1), L(", ")]), e("p", null, t(l.$t("later")), 1)])])
            }
        }
    });
const ai = ae(ti, [
        ["__scopeId", "data-v-415fa4b1"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Wallet/Withdraw/noRightTimeDialog.vue"]
    ]),
    Gt = f => (Ie("data-v-80a607a5"), f = f(), Ae(), f),
    ni = {
        class: "withdraw__container"
    },
    oi = {
        class: "withdraw__container-content"
    },
    si = {
        class: "recycleBtnD c2c"
    },
    li = {
        class: "recycleBtnD c2c"
    },
    ii = {
        key: 1,
        class: "bankInfoItem usdt"
    },
    ri = ["src"],
    di = {
        key: 2,
        class: "bankInfoItem usdt KBZ"
    },
    ci = ["src"],
    ui = {
        key: 0
    },
    pi = {
        key: 1
    },
    vi = {
        key: 0
    },
    _i = {
        key: 1
    },
    mi = {
        class: "recycleBtnD"
    },
    hi = {
        class: "succeed"
    },
    wi = {
        class: "van-dialog__content-title"
    },
    fi = {
        class: "van-dialog__content-note"
    },
    yi = {
        class: "succeedImg"
    },
    gi = {
        class: "c2cTip"
    },
    $i = ["innerHTML"],
    ki = ["innerHTML"],
    bi = {
        class: "pwd"
    },
    Ci = {
        class: "pwd-head ar-1px-b"
    },
    Ti = Gt(() => e("input", {
        type: "text",
        class: "is-hidden"
    }, null, -1)),
    Ni = Gt(() => e("input", {
        type: "password",
        class: "is-hidden"
    }, null, -1)),
    Si = {
        class: "red"
    },
    Ii = {
        class: "forgetPwd"
    },
    Ai = {
        class: "btnD"
    },
    Wi = ["innerHTML"],
    Bi = {
        class: "question"
    },
    Ui = {
        class: "button"
    },
    Di = {
        class: "arupiAmount"
    },
    Pi = {
        class: "title1"
    },
    Ri = ["innerHTML"],
    Oi = {
        class: "button"
    },
    Mi = {
        class: "arupiAmount"
    },
    Vi = {
        class: "title1"
    },
    Li = {
        class: "title2"
    },
    ji = {
        class: "button"
    },
    qi = te({
        __name: "index",
        setup(f) {
            const {
                setWithdrawal: n,
                setWithdrawalsrule: s,
                setWithdrawalTypeslist: _
            } = Oe(), l = g(!1), r = g(!1), d = g(!1), {
                t: o
            } = me(), {
                setLoading: h
            } = Pe(), {
                getUserInfo: w,
                getRegisterState: a,
                $state: m
            } = ft(), p = ve(), B = We(), c = Xe(), D = g(), y = g(), A = g(), T = g({}), S = g({
                balance: 0,
                walletActivationStatus: 0,
                walletAddress: ""
            }), q = g(), N = g(0), W = g(!1), H = g(!1), ee = z(() => m.isOpenForgetPasswordSMSState), P = qt(), se = Re(), b = z(() => P.userInfo), F = z(() => {
                var C;
                return I.type === 22 && ((C = S.value) == null ? void 0 : C.walletActivationStatus) === 0
            }), Z = g(""), M = g(!1), J = z(() => {
                var K, Se;
                const C = [4, 20, 22, 23, 24];
                return I.bid == 0 || I.amount < 1 ? !1 : [2, 27].includes(I.type) && I.amount > 0 ? I.amount % 100 == 0 : C.includes(I.type) && I.amount > 0 ? !(pe.value.withdrawalslist.length == 0 || I.amount > pe.value.withdrawalsrule.canWithdrawAmount) : !(![1, 2, 3, 5, 6, 8, 10].includes(I.type) || (K = D.value) != null && K.showValidate || (Se = D.value) != null && Se.showValidateUB || I.type == 1 && I.amount.toString().indexOf(".") != -1)
            }), V = g(!1), U = g(!1), j = g(!1), x = g(!1), ue = g(!1), I = he({
                amount: 0,
                pwd: "",
                type: 0,
                bid: 0,
                name: "",
                tip: ""
            }), Be = g(null), fe = g(""), pe = g({
                withdrawalslist: [],
                withdrawalsrule: {}
            }), Y = z(() => {
                var C, O;
                return (O = (C = pe.value.withdrawalsrule) == null ? void 0 : C.arbWithdrawRecommand) == null ? void 0 : O.popupContent
            }), ie = z(() => {
                var C, O;
                return ((O = (C = pe.value.withdrawalsrule) == null ? void 0 : C.arbWithdrawRecommand) == null ? void 0 : O.giftPercent) || 0
            }), Ue = z(() => {
                var C, O;
                return ((O = (C = pe.value.withdrawalsrule) == null ? void 0 : C.arbWithdrawRecommand) == null ? void 0 : O.arbGiftPercent) || 0
            }), ke = g([]), De = g(""), ce = g(""), Me = g(!1), Ve = g(!1), et = g([]), Ne = g({}), de = z(() => I.type !== 27 ? pe.value.withdrawalslist || [] : pe.value.withdrawalslist.filter(C => C.bankCode === De.value)), Ce = g([]), He = g("");

            function aa() {
                p.back()
            }
            const na = () => {
                if (l.value = !l.value, l.value) {
                    const C = new Date().getTime() + 2592e6;
                    localStorage.setItem("popupHideUntil", C.toString())
                } else localStorage.removeItem("popupHideUntil")
            };
            async function oa() {
                Be.value && clearTimeout(Be.value), Be.value = setTimeout(async () => {
                    if (b.value.isAllowWithdraw == 0) {
                        H.value = !0, j.value = !1;
                        return
                    }
                    let C = pe.value.withdrawalsrule;
                    I.amount = Number(I.amount);
                    var O = /^\d+(\.\d{1,2})?$/;
                    if (!O.test(I.amount.toString())) {
                        E(o("showDialogTip1")), j.value = !1;
                        return
                    }
                    if (I.amount > C.maxPrice || I.amount < C.minPrice) {
                        E(o("wordWithdrawal", [re(C.minPrice), re(C.maxPrice)])), j.value = !1;
                        return
                    }
                    if (!I.pwd) {
                        E(o("emptyPassword")), j.value = !1;
                        return
                    }
                    h(!0);
                    const K = await la(Da(I));
                    K && (K.code !== 0 && K.msgCode == 220 ? (x.value = !0, setTimeout(function() {
                        x.value = !1
                    }, 3e3)) : K.code !== 0 && K.msgCode == 280 ? setTimeout(function() {
                        I.type == 20 && (K != null && K.data) && (localStorage.setItem("c2cOrderNo", K == null ? void 0 : K.data), p.push({
                            name: "Withdraw-C2cDetail",
                            query: {
                                order: K == null ? void 0 : K.data
                            }
                        }))
                    }, 2e3) : K.code !== 0 && K.msgCode === 1009 ? await ya({
                        message: o("code1009")
                    }) : K.code !== 0 && K.msgCode === 287 ? st() : I.type == 20 ? (U.value = !0, fe.value = K == null ? void 0 : K.data) : V.value = !0), j.value = !1, h(!1)
                }, 500)
            }

            function sa() {
                const C = {
                    1: "Withdraw-BankCard",
                    3: "Withdraw-USDT",
                    10: "Withdraw-USDT",
                    5: "Withdraw-PIX"
                };
                p.replace({
                    name: C[I.type]
                })
            }
            const la = async C => await C.then(K => K && K.code !== 0 ? [220, 1009].includes(K.msgCode) ? K : [280].includes(K.msgCode) ? (lt(K), K) : (lt(K), null) : K).catch(K => (lt(K), null));
            async function kt(C) {
                C == "c2c" ? (U.value = !1, (I.type == 20 || I.type == 2) && fe.value && (localStorage.setItem("c2cOrderNo", fe.value), p.push({
                    name: "Withdraw-C2cDetail",
                    query: {
                        order: fe.value
                    }
                }))) : (V.value = !1, await p.push({
                    name: "WithdrawHistory"
                }))
            }
            async function ia() {
                Me.value = !1, I.pwd = "", j.value = !0
            }
            async function ra() {
                var C, O;
                if (!ue.value) try {
                    ue.value = !0;
                    const K = typeof((C = Ne.value) == null ? void 0 : C.withdrawNumber) == "string",
                        Se = K ? Vt({
                            withdrawId: (O = Ne.value) == null ? void 0 : O.withdrawID,
                            smsCode: ce.value,
                            categoryId: 27
                        }) : Ft({
                            bid: I.bid,
                            smsCode: ce.value,
                            categoryId: 27
                        }),
                        Le = await X(Se);
                    ce.value = "", Le && (Ve.value = !1, K ? (bt(), st()) : Me.value = !0)
                } finally {
                    ue.value = !1
                }
            }

            function ot() {
                var C;
                if (I.type == 27 && se.getNeedFastKycValidIsOpen) {
                    const O = de.value.find(K => K.bid == I.bid);
                    if (O && !O.isKycOnline) return Ne.value = O, Ve.value = !0;
                    if (O && O.isKycOnline) return Me.value = !0
                }
                I.type == 21 ? (C = y.value) != null && C.isActiveC && (I.pwd = "", j.value = !0) : J.value && (I.pwd = "", j.value = !0)
            }
            async function da() {
                var O, K;
                h(!0);
                const C = await X(Ba());
                if (C) {
                    Ce.value = (C == null ? void 0 : C.data.withdrawlist) || [], _(Ce.value), c.getWithdrawal.type && Ce.value.find(be => be.withdrawID == c.getWithdrawal.type) ? I.type = c.getWithdrawal.type : Ce.value.find(be => be.withdrawID == c.getWithdrawal.type) || (I.type = 0), I.type == 0 && (I.type = Ce.value[0].withdrawID, He.value = Ce.value[0].name, I.type == 20 && (W.value = !0)), [4, 23, 24].includes(I.type) && (He.value = ((O = Ce.value.find(be => be.withdrawID == I.type)) == null ? void 0 : O.name) || ""), I.type == 22 && (He.value = ((K = Ce.value.find(be => be.withdrawID == 22)) == null ? void 0 : K.name) || "");
                    let Se = localStorage.getItem("popupHideUntil") || void 0;
                    const Le = new Date().getTime();
                    if (M.value = C.data.isOpenSafeGuide, M.value) {
                        const be = parseInt(Se, 10);
                        Le < be && (M.value = !1), Z.value = C.data.safeGuideContent || ""
                    }
                }
                h(!1)
            }
            const ca = async () => {
                    try {
                        const C = await Wa();
                        (C == null ? void 0 : C.code) === 0 ? S.value = C.data : E({
                            message: C == null ? void 0 : C.msg
                        })
                    } catch (C) {
                        console.log("error", C)
                    }
                },
                bt = async () => {
                    try {
                        const C = await Pa({
                            categoryId: 27
                        });
                        if ((C == null ? void 0 : C.code) === 0 && (et.value = C == null ? void 0 : C.data, et.value.length)) {
                            const O = C.data[0];
                            Ne.value = O, Ve.value = !0, ce.value = ""
                        }
                    } catch {}
                };
            async function Ct(C) {
                I.type != C.withdrawID && (p.replace(), C.withdrawID == 20 && (W.value = !0), I.type = C.withdrawID, T.value = {}, await st(), He.value = C.name || "", I.bid = de.value.length > 0 ? de.value[0].bid : 0, I.amount = 0, D.value && (D.value.usdtCount = 0))
            }

            function ua() {
                T.value = pe.value.withdrawalslist.find(O => O.bid == I.bid);
                const C = I.type === 27 ? de.value : pe.value.withdrawalslist || [];
                !T.value && C.length && (I.bid = C[0].bid, T.value = C[0])
            }
            async function st() {
                var O, K, Se, Le;
                h(!0);
                const C = await X(Ze({
                    withdrawid: I.type
                }));
                h(!1), C && (pe.value = C.data, ke.value = (C == null ? void 0 : C.data.arUpiRecommandBankList) || [], I.type === 27 && (ke.value.length > 0 && !B.query.bankCode ? De.value = ke.value[0].bankCode : De.value = B.query.bankCode), c.setWithdrawalslist(C.data.withdrawalslist), s((O = C.data) == null ? void 0 : O.withdrawalsrule), (Se = (K = C.data) == null ? void 0 : K.withdrawalsrule) != null && Se.arbWithdrawRecommand && !d.value && (r.value = !0), C.data.lastBandCarkName ? localStorage.setItem("lastBandCarkName", (Le = C.data) == null ? void 0 : Le.lastBandCarkName) : localStorage.removeItem("lastBandCarkName"), ua())
            }

            function pa() {
                p.push({
                    name: "CustomerService"
                })
            }

            function va() {
                p.push({
                    name: "rpwd"
                })
            }
            const _a = () => {
                    p.push({
                        name: "StrongBox"
                    })
                },
                ma = async () => {
                    const C = await X(Ua({
                            key: "C2CWithdrawRewardRate"
                        })),
                        O = (C == null ? void 0 : C.data.value1) || 0;
                    N.value = Number(O)
                },
                Tt = C => {
                    I.amount = C
                };
            je(I, C => {
                c.setWithdrawal({ ...C
                }), n(C)
            }), je(() => I.type, C => {
                C === 27 && bt()
            });
            const ha = async () => {
                var O, K;
                const C = (K = (O = p.currentRoute.value) == null ? void 0 : O.query) == null ? void 0 : K.bid;
                c.getWithdrawal.type && (I.type = c.getWithdrawal.type), w({
                    signature: P.token
                }), a(), C && (I.bid = Number(C)), await da(), await st(), await ma()
            };
            return _e(() => {
                ha()
            }), (C, O) => {
                var St, It;
                const K = R("NavBar"),
                    Se = R("svg-icon"),
                    Le = R("van-icon"),
                    be = R("van-dialog"),
                    wa = R("van-popup"),
                    Nt = Fe("lazy");
                return i(), u(Q, null, [e("div", ni, [v(K, {
                    title: C.$t("withdraw"),
                    "left-arrow": "",
                    onClickLeft: aa,
                    onClickRight: O[0] || (O[0] = ne => k(p).push({
                        name: "WithdrawHistory"
                    }))
                }, {
                    right: G(() => [e("span", null, t(C.$t("withdrawRecords")), 1)]),
                    _: 1
                }, 8, ["title"]), e("div", oi, [$("资产余额"), v(pn, {
                    data_NewSetWithdrawal: I,
                    withdrawalsrule: pe.value.withdrawalsrule
                }, null, 8, ["data_NewSetWithdrawal", "withdrawalsrule"]), $("提款方式"), v(Kn, {
                    data_NewSetWithdrawal: I,
                    withdrawalTypeslist: Ce.value,
                    c2cAward: N.value,
                    onOnSelectWithdrawalType: Ct,
                    maxRechargeRifts: ie.value,
                    ArRechargeRifts: Ue.value
                }, null, 8, ["data_NewSetWithdrawal", "withdrawalTypeslist", "c2cAward", "maxRechargeRifts", "ArRechargeRifts"]), $(" upi "), [27, 2].includes(I.type) ? (i(), u(Q, {
                    key: 0
                }, [ke.value.length && I.type !== 2 ? (i(), ye(Jn, {
                    key: 0,
                    bankList: ke.value,
                    "bank-code": De.value,
                    onOnSelectWithdrawalType: O[1] || (O[1] = ne => {
                        var At;
                        De.value = ne, I.bid = ((At = de.value[0]) == null ? void 0 : At.bid) || 0
                    })
                }, null, 8, ["bankList", "bank-code"])) : $("v-if", !0), v(Dt, {
                    bankCode: De.value,
                    withdrawalType: I.type,
                    withdrawalslist: de.value,
                    bid: I.bid
                }, null, 8, ["bankCode", "withdrawalType", "withdrawalslist", "bid"])], 64)) : $("v-if", !0), $(" c2cupi "), I.type == 20 ? (i(), u(Q, {
                    key: 1
                }, [v(Dt, {
                    withdrawalslist: pe.value.withdrawalslist,
                    bid: I.bid
                }, null, 8, ["withdrawalslist", "bid"]), v(Bs, {
                    c2crule: pe.value.withdrawalsrule,
                    c2cAward: N.value,
                    onSetc2cAmount: Tt,
                    c2cName: ((St = Ce.value.find(ne => ne.withdrawID == 20)) == null ? void 0 : St.name) || ""
                }, {
                    default: G(() => [e("div", si, [e("button", {
                        class: oe(["recycleBtn", {
                            active: J.value
                        }]),
                        onClick: ot
                    }, t(C.$t("withdraw")), 3)])]),
                    _: 1
                }, 8, ["c2crule", "c2cAward", "c2cName"]), v(tl, {
                    ref_key: "c2cRecordRef",
                    ref: q
                }, null, 512)], 64)) : I.type == 21 ? (i(), ye(Gl, {
                    key: 2,
                    onOnShowPwdD: O[2] || (O[2] = ne => ot()),
                    ref_key: "ArCardRef",
                    ref: y
                }, null, 512)) : [4, 23, 24, 22].includes(I.type) ? (i(), u(Q, {
                    key: 3
                }, [I.type === 22 ? (i(), ye(Nl, {
                    key: 0,
                    withdrawalslist: pe.value.withdrawalslist,
                    withdrawType: I.type,
                    bid: I.bid,
                    name: He.value,
                    rsnInfo: S.value,
                    currentType: Ce.value.find(ne => ne.withdrawID == 22),
                    onGetRnsTypeInfo: ca
                }, null, 8, ["withdrawalslist", "withdrawType", "bid", "name", "rsnInfo", "currentType"])) : (i(), ye(hl, {
                    key: 1,
                    withdrawalslist: pe.value.withdrawalslist,
                    withdrawType: I.type,
                    bid: I.bid,
                    name: He.value
                }, null, 8, ["withdrawalslist", "withdrawType", "bid", "name"])), F.value ? $("v-if", !0) : (i(), ye(ul, {
                    key: 2,
                    rule: pe.value.withdrawalsrule,
                    award: N.value,
                    wtype: I.type,
                    onSetc2cAmount: Tt,
                    name: ((It = Ce.value.find(ne => ne.withdrawID == 20)) == null ? void 0 : It.name) || ""
                }, {
                    default: G(() => [e("div", li, [e("button", {
                        class: oe(["recycleBtn", {
                            active: J.value
                        }]),
                        onClick: ot
                    }, t(C.$t("withdraw")), 3)])]),
                    _: 1
                }, 8, ["rule", "award", "wtype", "name"])), $("提现记录"), F.value ? $("v-if", !0) : (i(), ye(mt, {
                    key: 3,
                    ref_key: "withdrawHistory",
                    ref: A
                }, null, 512))], 64)) : (i(), u(Q, {
                    key: 4
                }, [$("银行卡模块"), pe.value.withdrawalslist.length ? (i(), u("div", {
                    key: 0,
                    class: "bankInfo",
                    onClick: O[3] || (O[3] = ne => sa())
                }, [
                    [1, 5].includes(I.type) ? (i(), u("div", {
                        key: 0,
                        class: oe(["bankInfoItem", `type${I.type}`])
                    }, [e("div", null, [v(Se, {
                        name: I.type
                    }, null, 8, ["name"]), e("span", null, t(T.value.bankName), 1)]), e("div", null, [e("span", null, t(T.value.beneficiaryName), 1), e("span", null, t(T.value.accountNo), 1)]), v(Le, {
                        name: "arrow"
                    })], 2)) : $("v-if", !0), [3, 10].includes(I.type) ? (i(), u("div", ii, [e("div", null, [e("img", {
                        src: k(ge)("wallet/withdrawType", `${I.type}`)
                    }, null, 8, ri), e("span", null, t(T.value.bankName), 1)]), e("div", null, [e("span", null, t(T.value.accountNo), 1), v(Le, {
                        name: "arrow"
                    })]), e("div", null, [e("span", null, t(T.value.usdtRemarkName), 1)])])) : $("v-if", !0), [6, 8].includes(I.type) ? (i(), u("div", di, [e("div", null, [e("img", {
                        src: k(ge)("wallet/withdrawType", `${I.type}`)
                    }, null, 8, ci), I.type == 6 ? (i(), u("span", ui, t(T.value.bankName), 1)) : $("v-if", !0), I.type == 8 ? (i(), u("span", pi, t(T.value.walletName), 1)) : $("v-if", !0)]), e("div", null, [I.type == 6 ? (i(), u("span", vi, t(T.value.accountNo), 1)) : $("v-if", !0), I.type == 8 ? (i(), u("span", _i, t(T.value.mobileNO), 1)) : $("v-if", !0)])])) : $("v-if", !0)
                ])) : $("v-if", !0), le(v(ct, {
                    type: I.type,
                    isShowhintTextO: !0
                }, null, 8, ["type"]), [
                    [pt, [1, 3, 6, 8, 5, 10].includes(I.type) && pe.value.withdrawalslist.length == 0]
                ]), $("输入区"), v(Ro, {
                    data_NewSetWithdrawal: I,
                    withdrawalsrule: pe.value.withdrawalsrule,
                    withdrawalslist: pe.value.withdrawalslist,
                    ref_key: "withdrawField",
                    ref: D
                }, null, 8, ["data_NewSetWithdrawal", "withdrawalsrule", "withdrawalslist"]), e("div", mi, [e("button", {
                    class: oe(["recycleBtn", {
                        active: J.value
                    }]),
                    onClick: ot
                }, t(C.$t("withdraw")), 3)]), $("提现说明组件"), v(ut, {
                    withdrawType: I.type,
                    withdrawalsrule: pe.value.withdrawalsrule
                }, null, 8, ["withdrawType", "withdrawalsrule"]), $("提现记录"), v(mt, {
                    ref_key: "withdrawHistory",
                    ref: A
                }, null, 512)], 64))]), $("提现成功弹窗"), v(be, {
                    show: V.value,
                    "onUpdate:show": O[5] || (O[5] = ne => V.value = ne),
                    "show-confirm-button": !1,
                    "z-index": "100"
                }, {
                    default: G(() => [le(e("img", hi, null, 512), [
                        [Nt, k(ge)("public", "succeed")]
                    ]), e("div", wi, t(C.$t("tipWithdrawalApplicationSuccess")), 1), e("div", fi, [e("span", null, t(C.$t("tipWithdrawWillBeCompletedIn2Hours")), 1), e("span", null, t(C.$t("tipPlaWaitPaciently")) + "...", 1)]), e("div", {
                        class: "van-dialog__content-btn",
                        onClick: O[4] || (O[4] = ne => kt())
                    }, t(C.$t("confirm")), 1)]),
                    _: 1
                }, 8, ["show"]), v(_t, {
                    class: "c2c",
                    show: U.value,
                    "onUpdate:show": O[6] || (O[6] = ne => U.value = ne),
                    showCancelBtn: !1,
                    onConfirm: O[7] || (O[7] = ne => kt("c2c")),
                    title: C.$t("withdrawTip2")
                }, {
                    header: G(() => [le(e("img", yi, null, 512), [
                        [Nt, k(ge)("public", "succeed")]
                    ])]),
                    content: G(() => [e("div", gi, [e("h1", {
                        innerHTML: C.$t("withdrawTip3")
                    }, null, 8, $i), e("p", {
                        innerHTML: C.$t("withdrawTip4")
                    }, null, 8, ki)])]),
                    _: 1
                }, 8, ["show", "title"]), $("输入密码弹窗"), j.value ? (i(), ye(wa, {
                    key: 0,
                    show: j.value,
                    "onUpdate:show": O[10] || (O[10] = ne => j.value = ne),
                    position: "bottom",
                    closeable: "",
                    round: ""
                }, {
                    default: G(() => [e("div", bi, [e("div", Ci, [v(Se, {
                        name: "safeIcon"
                    }), e("h1", null, t(C.$t("withdrawDialogDesc1")), 1)]), Ti, Ni, v(Ja, {
                        value: I.pwd,
                        "onUpdate:value": O[8] || (O[8] = ne => I.pwd = ne),
                        label: C.$t("withdrawDialogPh"),
                        maxlength: 32
                    }, null, 8, ["value", "label"]), e("span", Si, t(C.$t("withdrawDialogDesc3")), 1), e("div", Ii, [ee.value ? (i(), u("span", {
                        key: 0,
                        onClick: va
                    }, t(C.$t("withdrawDialogDesc4")), 1)) : $("v-if", !0), e("div", {
                        class: "red",
                        onClick: pa
                    }, t(C.$t("withdrawDialogDesc5")), 1)]), e("div", Ai, [e("button", {
                        onClick: O[9] || (O[9] = () => j.value = !1)
                    }, t(C.$t("withdrawDialogDesc6")), 1), e("button", {
                        onClick: oa
                    }, t(C.$t("withdrawDialogDesc7")), 1)])])]),
                    _: 1
                }, 8, ["show"])) : $("v-if", !0), $("不在提现时间内提示"), v(be, {
                    show: x.value,
                    "onUpdate:show": O[11] || (O[11] = ne => x.value = ne),
                    "show-confirm-button": !1,
                    "z-index": "100"
                }, {
                    default: G(() => [v(ai)]),
                    _: 1
                }, 8, ["show"]), v(be, {
                    show: W.value,
                    "onUpdate:show": O[13] || (O[13] = ne => W.value = ne),
                    showConfirmButton: !1,
                    class: "c2cconfirm",
                    width: "100%"
                }, {
                    default: G(() => [W.value ? (i(), ye(ws, {
                        key: 0,
                        showC2c: W.value,
                        "onUpdate:showC2c": O[12] || (O[12] = ne => W.value = ne)
                    }, null, 8, ["showC2c"])) : $("v-if", !0)]),
                    _: 1
                }, 8, ["show"]), v(_t, {
                    show: H.value,
                    "onUpdate:show": O[14] || (O[14] = ne => H.value = ne),
                    showCancelBtn: !1,
                    showCloseIcon: !0,
                    clickOutSide: !0,
                    onConfirm: O[15] || (O[15] = () => H.value = !1)
                }, {
                    content: G(() => [e("h1", null, t(C.$t("withdrwsTip1")), 1)]),
                    _: 1
                }, 8, ["show"])]), v(be, {
                    "class-name": "safebox-dialog",
                    show: M.value,
                    "onUpdate:show": O[17] || (O[17] = ne => M.value = ne)
                }, {
                    footer: G(() => [e("div", Bi, t(C.$t("safeG")), 1), e("div", {
                        class: oe(["active", {
                            a: l.value
                        }]),
                        onClick: na
                    }, [v(Se, {
                        name: "active"
                    }), L(t(C.$t("checkSafeBox")), 1)], 2), e("div", Ui, [e("div", {
                        onClick: O[16] || (O[16] = ne => M.value = !1)
                    }, t(C.$t("no")), 1), e("div", {
                        onClick: _a
                    }, t(C.$t("go")), 1)])]),
                    default: G(() => [e("div", {
                        class: "content",
                        innerHTML: Z.value
                    }, null, 8, Wi)]),
                    _: 1
                }, 8, ["show"]), v(be, {
                    class: "arupiAmount-dialog",
                    closeOnClickOverlay: !0,
                    show: r.value,
                    "onUpdate:show": O[20] || (O[20] = ne => r.value = ne),
                    "show-confirm-button": !1,
                    width: 327
                }, {
                    default: G(() => [e("div", Di, [e("div", Pi, t(C.$t("arupiTitle")), 1), e("div", {
                        class: "title2",
                        innerHTML: Y.value
                    }, null, 8, Ri), e("div", Oi, [e("div", {
                        class: "goBuy",
                        onClick: O[18] || (O[18] = () => {
                            Ct({
                                withdrawID: 21
                            }), r.value = !1, d.value = !0
                        })
                    }, t(C.$t("goarWithdraw")), 1), e("div", {
                        class: "clance",
                        onClick: O[19] || (O[19] = () => {
                            r.value = !1, d.value = !0
                        })
                    }, t(C.$t("cancel")), 1)])])]),
                    _: 1
                }, 8, ["show"]), v(be, {
                    class: "arupiAmount-dialog",
                    closeOnClickOverlay: !0,
                    show: Me.value,
                    "onUpdate:show": O[22] || (O[22] = ne => Me.value = ne),
                    "show-confirm-button": !1,
                    width: 327
                }, {
                    default: G(() => [e("div", Mi, [e("div", Vi, t(C.$t("kindTips")), 1), e("div", Li, [e("p", null, t(C.$t("quickTips")), 1), e("p", null, t(C.$t("quickTips2")), 1)]), e("div", ji, [e("div", {
                        class: "clance",
                        onClick: O[21] || (O[21] = ne => Me.value = !1)
                    }, t(C.$t("changeAccount")), 1), e("div", {
                        class: "goBuy",
                        onClick: ia
                    }, t(C.$t("continueAccount")), 1)])])]),
                    _: 1
                }, 8, ["show"]), v(be, {
                    show: Ve.value,
                    "onUpdate:show": O[25] || (O[25] = ne => Ve.value = ne),
                    showConfirmButton: !1,
                    width: "fit-content",
                    "lazy-render": ""
                }, {
                    default: G(() => [v(dt, {
                        bid: Ne.value.bid,
                        bank: Ne.value.bankCode,
                        upi: Ne.value.upiAccount || Ne.value.accountNo,
                        mobile: Ne.value.mobileNo,
                        code: ce.value,
                        "onUpdate:code": O[23] || (O[23] = ne => ce.value = ne),
                        withdrawalId: Ne.value.withdrawID,
                        withdrawalAmount: Ne.value.price,
                        onConfirm: ra,
                        onClose: O[24] || (O[24] = () => {
                            Ve.value = !1, ce.value = ""
                        })
                    }, null, 8, ["bid", "bank", "upi", "mobile", "code", "withdrawalId", "withdrawalAmount"])]),
                    _: 1
                }, 8, ["show"])], 64)
            }
        }
    });
const Fi = ae(qi, [
        ["__scopeId", "data-v-80a607a5"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/wallet/Withdraw/index.vue"]
    ]),
    __ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Fi
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    zi = {
        class: "chooseBank__container"
    },
    Ei = {
        class: "search"
    },
    xi = ["placeholder"],
    Hi = {
        class: "chooseBank__container-content"
    },
    Ki = {
        class: "chooseBank__container-content-items"
    },
    Zi = {
        class: "ar-1px-b"
    },
    Gi = ["onClick"],
    Qi = {
        class: "chooseBank__container-content-items__title"
    },
    Yi = ["src"],
    Xi = te({
        __name: "index",
        props: {
            bankList: {
                type: Array,
                required: !0
            }
        },
        emits: ["onSelectItem"],
        setup(f, {
            emit: n
        }) {
            const s = f,
                _ = g("");
            let l = he([]),
                r = g([]);

            function d(h) {
                n("onSelectItem", h)
            }
            async function o() {
                if (console.log("----------->", Array.isArray(s.bankList)), Array.isArray(s.bankList) && s.bankList.length > 0) {
                    l = s.bankList, r.value = l;
                    return
                }
                const h = await X(Ge({
                    withdrawid: 1
                }));
                h && (l = h.data.banklist, r.value = l)
            }
            return je(_, () => {
                l.length > 0 && (r.value = l.filter(h => h.bankName.toLowerCase().indexOf(_.value.toLowerCase()) !== -1))
            }), _e(() => {
                o()
            }), (h, w) => {
                const a = R("van-icon");
                return i(), u("div", zi, [e("div", Ei, [v(a, {
                    name: "search",
                    size: "35"
                }), le(e("input", {
                    placeholder: h.$t("phSearchBank"),
                    "onUpdate:modelValue": w[0] || (w[0] = m => _.value = m)
                }, null, 8, xi), [
                    [we, _.value, void 0, {
                        trim: !0
                    }]
                ])]), e("div", Hi, [e("div", Ki, [e("div", Zi, t(h.$t("selectBank")), 1), (i(!0), u(Q, null, $e(k(r), m => (i(), u("div", {
                    key: m.bankID,
                    class: "chooseBank__container-content-items__item ar-1px-b",
                    onClick: p => d(m)
                }, [e("div", Qi, [e("img", {
                    src: m.bankLogo,
                    alt: ""
                }, null, 8, Yi), e("span", null, t(m.bankName), 1)])], 8, Gi))), 128))])])])
            }
        }
    });
const Qt = ae(Xi, [
        ["__scopeId", "data-v-c1c91417"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/wallet/Withdraw/ChooseBank/index.vue"]
    ]),
    m_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Qt
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Ji = {
        class: "banks-mask"
    },
    er = {
        class: "choose-bank"
    },
    tr = {
        class: "choose-title"
    },
    ar = {
        class: "choose-list"
    },
    nr = {
        class: "warm-tips"
    },
    or = {
        class: "bank-radio-group"
    },
    sr = te({
        __name: "banks",
        props: {
            modelValue: {
                type: Boolean,
                default: !1
            },
            list: {
                type: Array,
                default: () => []
            }
        },
        emits: ["update:modelValue", "changeBank"],
        setup(f, {
            emit: n
        }) {
            const s = f,
                _ = g({
                    name: "",
                    code: 0
                }),
                l = () => {
                    const d = _.value.code,
                        o = s.list.find(h => h.code == d);
                    d !== 0 && o && (n("changeBank", o), n("update:modelValue", !1))
                },
                r = () => {
                    n("update:modelValue", !1)
                };
            return (d, o) => {
                const h = R("van-radio"),
                    w = R("van-radio-group"),
                    a = R("svg-icon");
                return s.modelValue ? (i(), ye(ga, {
                    key: 0,
                    to: "body"
                }, [e("div", Ji, [e("div", er, [e("div", tr, t(d.$t("selectBank")), 1), e("div", ar, [e("p", nr, t(d.$t("chooseBankWarmTips")), 1), e("div", or, [v(w, {
                    class: "bank-radio-group-van",
                    modelValue: _.value.code,
                    "onUpdate:modelValue": o[0] || (o[0] = m => _.value.code = m)
                }, {
                    default: G(() => [(i(!0), u(Q, null, $e(s.list, m => (i(), ye(h, {
                        class: "bank-radio-item",
                        name: m.code
                    }, {
                        default: G(() => [L(t(m.name), 1)]),
                        _: 2
                    }, 1032, ["name"]))), 256))]),
                    _: 1
                }, 8, ["modelValue"])]), e("button", {
                    class: "confirm-button",
                    onClick: l
                }, t(d.$t("confirm")), 1)])]), e("div", {
                    class: "close",
                    onClick: r
                }, [v(a, {
                    class: "img",
                    name: "close"
                })])])])) : $("v-if", !0)
            }
        }
    });
const lr = ae(sr, [
        ["__scopeId", "data-v-6db521fb"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/wallet/Withdraw/AddBankCard/banks.vue"]
    ]),
    ir = {
        class: "addBankCard__container"
    },
    rr = {
        key: 0,
        class: "addBankCard__container-content"
    },
    dr = {
        class: "addBankCard__container-content-top"
    },
    cr = ["src"],
    ur = {
        class: "addBankCard__container-content-item"
    },
    pr = {
        class: "label"
    },
    vr = {
        class: "addBankCard__container-content-item"
    },
    _r = {
        class: "label"
    },
    mr = ["placeholder", "readonly"],
    hr = {
        key: 0,
        class: "red"
    },
    wr = {
        key: 1,
        class: "red"
    },
    fr = {
        class: "addBankCard__container-content-item"
    },
    yr = {
        class: "label"
    },
    gr = ["placeholder"],
    $r = {
        class: "addBankCard__container-content-item"
    },
    kr = {
        class: "label phone_icon"
    },
    br = ["placeholder"],
    Cr = {
        key: 0,
        class: "addBankCard__container-content-item"
    },
    Tr = {
        class: "label"
    },
    Nr = ["placeholder"],
    Sr = {
        key: 1,
        class: "addBankCard__container-content-item"
    },
    Ir = {
        class: "label"
    },
    Ar = ["placeholder"],
    Wr = {
        key: 2,
        class: "addBankCard__container-content-item"
    },
    Br = {
        class: "label"
    },
    Ur = ["placeholder"],
    Dr = {
        key: 3,
        class: "addBankCard__container-content-item"
    },
    Pr = {
        class: "label"
    },
    Rr = ["placeholder"],
    Or = {
        class: "addBankCard__container-content-btn"
    },
    Mr = {
        key: 1
    },
    Vr = te({
        __name: "index",
        setup(f) {
            const n = g(!1),
                {
                    t: s
                } = me(),
                _ = g(0),
                {
                    setLoading: l
                } = Pe(),
                r = ft(),
                d = ve(),
                {
                    isOpenWithdraw: o,
                    isOpenAddBankCardOpenEmail: h
                } = ze(),
                w = d.currentRoute.value.query.fromV || "Withdraw-BankCard",
                a = g(),
                m = g([]),
                {
                    iseditor: p,
                    onInput: B,
                    setUL: c,
                    onLoad: D,
                    makeTxt: y
                } = Oe(),
                A = z(() => a.value ? a.value : s("addCardMsg1"));

            function T(Y) {
                b.bankid = Y.bankID, a.value = Y.bankName, _.value = 0
            }
            const S = z(() => _.value == 0 ? s("titleAddBankCard") : s("selectBank")),
                q = g(!1),
                N = g(!1),
                W = g(!1);
            let H = he([]);
            const ee = Re(),
                P = z(() => ee.getDollarSign);
            P.value && (q.value = ["₫", "K"].includes(P.value), N.value = P.value == "₹", W.value = P.value == "৳");

            function se() {
                if (_.value > 0) return _.value = 0;
                d.replace({
                    name: w,
                    query: {
                        type: "Add"
                    }
                })
            }
            const b = he({
                smsCode: "",
                ifsccode: "",
                bankid: 0,
                beneficiaryname: "",
                accountno: "",
                email: "",
                mobileno: "",
                bankcitycode: "",
                bankprovincecode: "",
                bankbranchaddress: "",
                type: "",
                codeType: Te.addBankCard
            });
            _e(() => {
                F()
            });
            async function F() {
                const Y = await X(Ge({
                    withdrawid: 1
                }));
                Y && (H = Y.data.banklist, b.ifsccode && b.ifsccode.length >= 4 && Be())
            }
            const M = Ee({
                    content: () => v(xe, {
                        type: b.type,
                        "onUpdate:type": Y => b.type = Y,
                        code: b.smsCode,
                        "onUpdate:code": Y => b.smsCode = Y,
                        onConfirm: j,
                        codeType: Te.addBankCard
                    }, null),
                    beforeClose: () => {
                        b.smsCode = ""
                    }
                }),
                J = z(() => !(b.beneficiaryname.trim().length == 0 || b.accountno.trim().length == 0 || b.mobileno.trim().length == 0 || !N.value && !W.value && b.bankbranchaddress.trim().length == 0 || b.bankid == 0 || N.value == !0 && b.ifsccode.trim().length == 0 || W.value == !0 && b.ifsccode.trim().length == 0)),
                V = () => {
                    const Y = localStorage.getItem("numberType") || r.userForm.numberType;
                    if (!J.value) return !1;
                    if (b.bankid == 0) return E({
                        message: s("addCardMsg1"),
                        wordBreak: "break-word"
                    });
                    if (b.beneficiaryname.toString().trim().length == 0) return E({
                        message: s("addCardMsg2"),
                        wordBreak: "break-word"
                    });
                    if (b.accountno.toString().trim().length == 0) return E({
                        message: s("addCardMsg3"),
                        wordBreak: "break-word"
                    }); {
                        let ie;
                        if (P.value == "R$") {
                            if (ie = /^[0-9\-]{6,25}$/, b.accountno.indexOf("-") == -1) return E({
                                message: s("code212"),
                                wordBreak: "break-word"
                            })
                        } else ie = /^[0-9]{6,25}$/;
                        if (!ie.test(b.accountno)) return E({
                            message: s("code212"),
                            wordBreak: "break-word"
                        })
                    }
                    if (A.value.toUpperCase() == "STATE BANK OF INDIA" && b.accountno.toString().trim().charAt(0) == "0") return E({
                        message: s("addBC1", [A.value]),
                        wordBreak: "break-word"
                    });
                    if (b.mobileno.toString().trim().length == 0) return E({
                        message: s("addCardMsg4"),
                        wordBreak: "break-word"
                    });
                    if (!nt(Y, b.mobileno.trim().length)) return E({
                        message: s("wrongTel"),
                        wordBreak: "break-word"
                    });
                    if (b.bankbranchaddress.toString().trim().length == 0 && !N.value && !W.value) return E({
                        message: s("addCardMsg5"),
                        wordBreak: "break-word"
                    });
                    if (h.value && b.email.toString().trim().length == 0) return E({
                        message: s("addCardMsg6"),
                        wordBreak: "break-word"
                    });
                    if (N.value == !0) {
                        if (b.ifsccode.trim().length == 0) return E({
                            message: s("phEnter") + s("IFSCCode"),
                            wordBreak: "break-word"
                        });
                        if (!/^[A-Za-z]{4}0[A-Za-z0-9]{6}$/.test(b.ifsccode)) return E({
                            message: s("IFSCCode") + s("formatErr"),
                            wordBreak: "break-word"
                        })
                    }
                    return h.value && !Kt.email1.test(b.email) ? E({
                        message: s(Zt.email),
                        wordBreak: "break-word"
                    }) : W.value == !0 && b.ifsccode.trim().length == 0 ? E({
                        message: s("phEnter") + " Routing Number",
                        wordBreak: "break-word"
                    }) : !0
                };
            async function U() {
                if (b.smsCode = "", V() === !0) {
                    if (o.value) return M.open();
                    await j()
                }
            }
            async function j() {
                const Y = localStorage.getItem("numberType") || r.userForm.numberType;
                l(!0), b.beneficiaryname = b.beneficiaryname.trim(), await X(Ra(Object.assign({}, b, {
                    mobileno: Y + b.mobileno
                }))) && (qe(s("addedSuccessfully")), M.close(), await d.replace({
                    name: w,
                    query: {
                        type: "Add"
                    },
                    replace: !0
                })), l(!1)
            }

            function x() {
                P.value == "R$" ? b.accountno = b.accountno.replace(/[^\d\-]+/g, "") : b.accountno = b.accountno.replace(/[^\d]+/g, "")
            }

            function ue(Y) {
                const ie = Y.substring(0, 4).toUpperCase();
                return H.filter(Ue => Ue.ifscCode.toUpperCase() === ie).map(Ue => ({
                    name: Ue.bankName,
                    code: Ue.bankID
                }))
            }
            const I = () => {
                    b.ifsccode = b.ifsccode.replace(/[^a-zA-Z0-9]/g, ""), c(b, "ifsccode")
                },
                Be = () => {
                    const Y = ue(b.ifsccode.substring(0, 4));
                    if (Y.length > 1 && b.ifsccode.length >= 4) return m.value = Y, n.value = !0;
                    const ie = Y[0] || {
                        name: "",
                        code: 0
                    };
                    ie && ie.code && b.ifsccode ? (a.value = ie.name, b.bankid = ie.code) : (a.value = s("addCardMsg1"), b.bankid = 0), c(b, "ifsccode")
                },
                fe = Y => {
                    a.value = Y.name, b.bankid = Y.code
                };
            z(() => {
                const Y = ue(b.ifsccode);
                return !(N.value && Y.code != 0 && b.ifsccode)
            });

            function pe() {
                _.value = 2
            }
            return D(b, "beneficiaryname"), (Y, ie) => {
                const Ue = R("NavBar"),
                    ke = R("svg-icon"),
                    De = R("van-icon");
                return i(), u(Q, null, [e("div", ir, [v(Ue, {
                    title: S.value,
                    "left-arrow": "",
                    onClickLeft: se
                }, null, 8, ["title"]), _.value == 0 ? (i(), u("div", rr, [e("div", dr, [e("img", {
                    src: k(ge)("wallet", "hint")
                }, null, 8, cr), e("span", null, t(Y.$t("tipBindUrOwnCardToEnsureFundSafety")), 1)]), e("div", ur, [e("div", pr, [v(ke, {
                    name: "bank"
                }), L(" " + t(Y.$t("selectBank")), 1)]), e("div", {
                    class: "selectB",
                    onClick: pe
                }, [L(t(A.value) + " ", 1), v(De, {
                    name: "arrow"
                })])]), $("验证收款人姓名"), e("div", vr, [e("div", _r, [v(ke, {
                    name: "name"
                }), L(" " + t(Y.$t("payeeName")), 1)]), le(e("input", {
                    placeholder: Y.$t("phEnterPayeeName"),
                    "onUpdate:modelValue": ie[0] || (ie[0] = ce => b.beneficiaryname = ce),
                    maxlength: "50",
                    onInput: ie[1] || (ie[1] = ce => k(y)(b, "beneficiaryname")),
                    readonly: k(p)
                }, null, 40, mr), [
                    [we, b.beneficiaryname, void 0, {
                        trim: !0
                    }]
                ]), q.value ? (i(), u("span", hr, t(Y.$t("validateDesc21")), 1)) : $("v-if", !0), q.value ? (i(), u("p", wr, t(Y.$t("example")) + " : DINH THI HUYEN", 1)) : $("v-if", !0)]), e("div", fr, [e("div", yr, [v(ke, {
                    name: "bankCard"
                }), L(" " + t(Y.$t("bankcardNo")), 1)]), le(e("input", {
                    placeholder: Y.$t("phEnterBankcardNo"),
                    "onUpdate:modelValue": ie[2] || (ie[2] = ce => b.accountno = ce),
                    maxlength: "25",
                    onInput: x
                }, null, 40, gr), [
                    [we, b.accountno, void 0, {
                        trim: !0
                    }]
                ])]), e("div", $r, [e("div", kr, [v(ke, {
                    name: "phone"
                }), L(" " + t(Y.$t("tel")), 1)]), le(e("input", {
                    placeholder: Y.$t("phEnterPayeeTel"),
                    "onUpdate:modelValue": ie[3] || (ie[3] = ce => b.mobileno = ce),
                    maxlength: "12",
                    onInput: ie[4] || (ie[4] = ce => k(B)(b, "mobileno"))
                }, null, 40, br), [
                    [we, b.mobileno, void 0, {
                        trim: !0
                    }]
                ])]), k(h) ? (i(), u("div", Cr, [e("div", Tr, [v(ke, {
                    name: "email"
                }), L(" " + t(Y.$t("email")), 1)]), le(e("input", {
                    type: "text",
                    placeholder: Y.$t("inputemail"),
                    "onUpdate:modelValue": ie[5] || (ie[5] = ce => b.email = ce),
                    maxlength: "250"
                }, null, 8, Nr), [
                    [we, b.email, void 0, {
                        trim: !0
                    }]
                ])])) : $("v-if", !0), N.value ? (i(), u("div", Sr, [e("div", Ir, [v(ke, {
                    name: "ifscCode"
                }), L(" " + t(Y.$t("IFSCCode")), 1)]), le(e("input", {
                    placeholder: Y.$t("phEnter") + Y.$t("IFSCCode"),
                    "onUpdate:modelValue": ie[6] || (ie[6] = ce => b.ifsccode = ce),
                    onBlur: Be,
                    onInput: I,
                    maxlength: "11"
                }, null, 40, Ar), [
                    [we, b.ifsccode, void 0, {
                        trim: !0
                    }]
                ])])) : $("v-if", !0), W.value ? (i(), u("div", Wr, [e("div", Br, [v(ke, {
                    name: "address"
                }), L(" Routing Number ")]), le(e("input", {
                    placeholder: Y.$t("phEnter") + " Routing Number",
                    "onUpdate:modelValue": ie[7] || (ie[7] = ce => b.ifsccode = ce)
                }, null, 8, Ur), [
                    [we, b.ifsccode, void 0, {
                        trim: !0
                    }]
                ])])) : $("v-if", !0), !N.value && !W.value ? (i(), u("div", Dr, [e("div", Pr, [v(ke, {
                    name: "address"
                }), L(" " + t(Y.$t("branchBankAddr")), 1)]), le(e("textarea", {
                    class: "textarea",
                    name: "remark",
                    id: "",
                    cols: "30",
                    rows: "10",
                    placeholder: Y.$t("phEnterBranchAddr"),
                    "onUpdate:modelValue": ie[8] || (ie[8] = ce => b.bankbranchaddress = ce),
                    maxlength: "100"
                }, null, 8, Rr), [
                    [we, b.bankbranchaddress, void 0, {
                        trim: !0
                    }]
                ])])) : $("v-if", !0), e("div", Or, [e("button", {
                    class: oe({
                        active: J.value
                    }),
                    onClick: U
                }, t(Y.$t("save")), 3)])])) : (i(), u("div", Mr, [$("选择银行卡"), v(Qt, {
                    bankList: k(H),
                    onOnSelectItem: T
                }, null, 8, ["bankList"])]))]), v(lr, {
                    modelValue: n.value,
                    "onUpdate:modelValue": ie[9] || (ie[9] = ce => n.value = ce),
                    list: m.value,
                    onChangeBank: fe
                }, null, 8, ["modelValue", "list"])], 64)
            }
        }
    });
const Lr = ae(Vr, [
        ["__scopeId", "data-v-1726638e"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/wallet/Withdraw/AddBankCard/index.vue"]
    ]),
    h_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Lr
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    at = document.createElement("canvas"),
    Rt = at.getContext("2d");
at.width = 1920;
at.height = 1080;
class jr extends Error {
    constructor() {
        super("can't process cross-origin image"), this.name = "DropImageFetchError"
    }
}
class qr extends Error {
    constructor() {
        super("drag-and-dropped file is not of type image and can't be decoded"), this.name = "DropImageDecodeError"
    }
}

function Yt(f, n, s) {
    let _, l;
    const r = new Promise((d, o) => {
        _ = d, l = o
    });
    return f.addEventListener(n, _), f.addEventListener(s, l), r.finally(() => {
        f.removeEventListener(n, _), f.removeEventListener(s, l)
    }), r
}

function Fr(f, n, s) {
    const _ = Math.min(1, at.width / n, at.height / s),
        l = _ * n,
        r = _ * s;
    return Rt.drawImage(f, 0, 0, l, r), Rt.getImageData(0, 0, l, r)
}

function zr(f) {
    const n = f.naturalWidth,
        s = f.naturalHeight;
    return Fr(f, n, s)
}
async function Er(f) {
    if (f.startsWith("http") && f.includes(location.host) === !1) throw new jr;
    const n = document.createElement("img");
    return n.src = f, await Yt(n, "load"), zr(n)
}
async function xr(f) {
    if (/image.*/.test(f.type)) {
        const n = new FileReader;
        n.readAsDataURL(f);
        const _ = (await Yt(n, "load")).target.result,
            l = await Er(_);
        return $a(l.data, l.width, l.height)
    } else throw new qr
}
const Xt = f => (Ie("data-v-b3c0cdff"), f = f(), Ae(), f),
    Hr = {
        class: "addupi_C"
    },
    Kr = {
        class: "addupi_C-header wallet_18"
    },
    Zr = Xt(() => e("div", {
        class: "addupi_C-title"
    }, "UPI Name", -1)),
    Gr = {
        class: "addupi_C-title"
    },
    Qr = {
        class: "addupi_C_number"
    },
    Yr = {
        class: "tip"
    },
    Xr = Xt(() => e("div", {
        class: "addupi_C-title"
    }, "UPI ID", -1)),
    Jr = {
        key: 0,
        class: "addupi_C-title"
    },
    ed = {
        key: 1,
        class: "addupi_C-uploader"
    },
    td = {
        class: "addupi_C-uploader-btn"
    },
    ad = {
        key: 2,
        class: "addupi_C-title"
    },
    nd = te({
        __name: "index",
        setup(f) {
            const n = ve(),
                s = We(),
                {
                    isOpenWithdraw: _
                } = ze(),
                l = Re(),
                r = g("91"),
                d = g(""),
                {
                    t: o
                } = me(),
                h = g(""),
                w = g([]),
                a = g(),
                m = z(() => n.currentRoute.value.query.bankCode || ""),
                {
                    iseditor: p,
                    onLoad: B,
                    makeTxt: c
                } = Oe(),
                D = () => {
                    n.replace({
                        name: "Withdraw-FastUpi",
                        query: {
                            type: "Add",
                            bankCode: m.value,
                            bid: s.query.bid || ""
                        }
                    })
                },
                y = he({
                    beneficiaryName: "",
                    accountNo: "",
                    smsCode: "",
                    type: "",
                    bankCode: m.value,
                    categoryId: m.value ? 27 : null,
                    mobileNo: "",
                    codeType: Te.addNewUPI_N,
                    confirmAccountNo: ""
                }),
                T = Ee({
                    content: () => m.value && l.getNeedFastKycValidIsOpen ? v(dt, {
                        code: y.smsCode,
                        "onUpdate:code": V => y.smsCode = V,
                        mobile: y.mobileNo,
                        onConfirm: M,
                        bank: m.value,
                        upi: y.accountNo
                    }, null) : v(xe, {
                        type: y.type,
                        "onUpdate:type": V => y.type = V,
                        code: y.smsCode,
                        "onUpdate:code": V => y.smsCode = V,
                        onConfirm: M,
                        codeType: y.codeType
                    }, null),
                    beforeClose: () => {
                        y.smsCode = ""
                    }
                }),
                S = V => (V.preventDefault(), !1);

            function q(V) {
                const U = V.target,
                    j = /[^0-9]/g;
                U.value = U.value.replace(j, "")
            }
            const N = V => {
                    y.accountNo = V.target.value.replace(/[\u4e00-\u9fa5]/g, "")
                },
                W = (V, U) => {
                    let j = "";
                    if (V.includes("://")) return j = new URL(V).searchParams.get("pa") || "", j === U; {
                        const x = V.match(/pa=([^&\s]+)/);
                        return j = x ? x[1] : "", j === U
                    }
                },
                H = async V => {
                    const U = w.value[0] || V,
                        j = y.accountNo || "";
                    if (!l.getNeedFastKycValidIsOpen && !m.value) return !0;
                    if (!j) return E(o("phEnterUPIID"));
                    if (!U) return E(o("withdrawQrcodeTips"));
                    try {
                        const x = await xr(U.file);
                        return W(x.data, j.trim()) ? !0 : E(o("qrupiId"))
                    } catch (x) {
                        return console.log(x), E(o("upiUploadImg"))
                    }
                },
                ee = async V => typeof await H(V) == "boolean";

            function P(V) {
                var ue;
                const U = sessionStorage.getItem("areaPhoneLenList");
                let x = (ue = JSON.parse(U).find(I => V.indexOf(I.area.replace("+", "")) == 0)) == null ? void 0 : ue.area.replace("+", "");
                x && (r.value = x, d.value = V.substring(x.length))
            }
            const se = z(() => y.beneficiaryName && y.accountNo && d && r),
                b = g(!1),
                F = async () => {
                    const V = await X(zt());
                    h.value = (V == null ? void 0 : V.data) || "", h.value != "" && P(h.value)
                },
                Z = async () => {
                    if (!l.getNeedKycValid) return !1;
                    const V = await X(Ma({
                        categoryId: 27,
                        accountNo: y.accountNo
                    }));
                    return V ? (V.data && E({
                        message: o("code254"),
                        wordBreak: "break-word"
                    }), V.data) : !1
                },
                M = async () => {
                    const {
                        confirmAccountNo: V,
                        ...U
                    } = y;
                    if (b.value) return;
                    b.value = !0;
                    const j = await X(Oa(U));
                    b.value = !1, j && (qe(o("addedSuccessfully")), T.close(), await n.replace({
                        name: "Withdraw-FastUpi",
                        query: {
                            bankCode: m.value,
                            bid: s.query.bid || ""
                        }
                    }))
                };
            B(y, "beneficiaryName");
            const J = async () => {
                const V = /^[a-zA-Z0-9]([a-zA-Z0-9._-]*[a-zA-Z0-9])?@[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)*$/;
                if (!y.mobileNo) return E(o("pphone"));
                if (!nt(r.value, `${y.mobileNo}`.trim().length)) return E({
                    message: o("wrongTel"),
                    wordBreak: "break-word"
                });
                if (!V.test(y.accountNo)) return E(o("UPIID"));
                if (typeof await H() == "boolean" && !await Z()) {
                    if (!V.test(y.confirmAccountNo) && !m.value) return E(o("confirmAccountNo"));
                    if (y.accountNo !== y.confirmAccountNo && !m.value) return E(o("UPIIDNotSame"));
                    if (m.value && l.getNeedFastKycValidIsOpen || _.value) return T.open();
                    M()
                }
            };
            return Mt(a, () => {
                a.value.close()
            }), F(), (V, U) => {
                const j = R("NavBar"),
                    x = R("svg-icon"),
                    ue = R("van-field"),
                    I = R("van-icon"),
                    Be = R("van-uploader");
                return i(), u("div", Hr, [v(j, {
                    title: `${k(Ye)(m.value)} ${V.$t("paymentMethod")}`,
                    "left-arrow": "",
                    onClickLeft: D
                }, null, 8, ["title"]), e("div", Kr, [v(x, {
                    name: m.value || "upi"
                }, null, 8, ["name"]), L(t(V.$t("UPIInformation")), 1)]), Zr, v(ue, {
                    class: "upi-input",
                    modelValue: y.beneficiaryName,
                    "onUpdate:modelValue": U[0] || (U[0] = fe => y.beneficiaryName = fe),
                    modelModifiers: {
                        trim: !0
                    },
                    maxlength: 30,
                    placeholder: V.$t("phEnterUPIName"),
                    readonly: k(p),
                    onInput: U[1] || (U[1] = fe => k(c)(y, "beneficiaryName")),
                    rules: [{
                        required: !0,
                        message: V.$t("phEnterUPIName")
                    }]
                }, null, 8, ["modelValue", "placeholder", "readonly", "rules"]), e("div", Gr, t(V.$t("phoneN")), 1), e("div", Qr, [v(ue, {
                    class: "upi-input number",
                    modelValue: y.mobileNo,
                    "onUpdate:modelValue": U[2] || (U[2] = fe => y.mobileNo = fe),
                    modelModifiers: {
                        number: !0,
                        trim: !0
                    },
                    type: "text",
                    onInput: q,
                    maxlength: k(Et)(r.value),
                    placeholder: V.$t("plsEnterTel")
                }, null, 8, ["modelValue", "maxlength", "placeholder"])]), e("div", Yr, [v(I, {
                    name: "warning-o",
                    size: "14"
                }), L(t(V.$t("upiTip1")), 1)]), Xr, v(ue, {
                    class: "upi-input",
                    modelValue: y.accountNo,
                    "onUpdate:modelValue": U[3] || (U[3] = fe => y.accountNo = fe),
                    modelModifiers: {
                        trim: !0
                    },
                    maxlength: 30,
                    type: "text",
                    onInput: N,
                    placeholder: V.$t("phEnterUPIID")
                }, null, 8, ["modelValue", "placeholder"]), m.value ? (i(), u("div", Jr, t(V.$t("withdrawQrcode")), 1)) : $("v-if", !0), m.value ? (i(), u("div", ed, [v(Be, {
                    ref: "uploadRef",
                    "max-size": 5e3 * 1024,
                    accept: "image/*",
                    "after-read": ee,
                    "preview-full-image": !1,
                    modelValue: w.value,
                    "onUpdate:modelValue": U[4] || (U[4] = fe => w.value = fe),
                    "max-count": 1,
                    onOversize: U[5] || (U[5] = () => k(vt)(V.$t("sellTip14")))
                }, {
                    default: G(() => [e("div", td, [v(x, {
                        name: "uploadIcon"
                    }), e("span", null, t(w.value.length === 0 ? V.$t("uploadImage") : V.$t("changeImage")), 1)])]),
                    _: 1
                }, 8, ["modelValue"])])) : $("v-if", !0), m.value ? $("v-if", !0) : (i(), u("div", ad, t(V.$t("confirm")) + " UPI ID", 1)), m.value ? $("v-if", !0) : (i(), ye(ue, {
                    key: 3,
                    onPaste: S,
                    class: "upi-input",
                    modelValue: y.confirmAccountNo,
                    "onUpdate:modelValue": U[6] || (U[6] = fe => y.confirmAccountNo = fe),
                    modelModifiers: {
                        trim: !0
                    },
                    maxlength: 30,
                    type: "text",
                    placeholder: V.$t("phEnterUPIID")
                }, null, 8, ["modelValue", "placeholder"])), e("div", {
                    class: oe(["bind-bank-sumbit", {
                        disable: !se.value
                    }]),
                    onClick: J
                }, t(V.$t("save")), 3)])
            }
        }
    });
const od = ae(nd, [
        ["__scopeId", "data-v-b3c0cdff"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/wallet/Withdraw/AddFastUpi/index.vue"]
    ]),
    w_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: od
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    sd = {
        class: "addKBZ"
    },
    ld = {
        class: "addKBZ-top"
    },
    id = ["src"],
    rd = {
        class: "addKBZ-item"
    },
    dd = {
        class: "label"
    },
    cd = {
        class: "selectB"
    },
    ud = {
        class: "addKBZ-item"
    },
    pd = {
        class: "label"
    },
    vd = ["placeholder", "readonly"],
    _d = {
        class: "addKBZ-item"
    },
    md = {
        class: "label"
    },
    hd = ["placeholder"],
    wd = te({
        __name: "index",
        setup(f) {
            const {
                iseditor: n,
                onInput: s,
                checkAccoutNo: _,
                onLoad: l,
                makeTxt: r
            } = Oe(), {
                t: d
            } = me(), o = ve(), {
                setLoading: h
            } = Pe();
            let w = he([]);
            const a = g(""),
                {
                    isOpenWithdraw: m
                } = ze(),
                p = he({
                    smsCode: "",
                    withdrawId: 8,
                    bankId: 0,
                    mobileNo: "",
                    beneficiaryName: "",
                    type: "",
                    codeType: Te.addKBZ
                }),
                B = z(() => !(p.mobileNo.trim().length == 0 || p.bankId == 0 || p.beneficiaryName.trim().length == 0));
            async function c() {
                const N = await X(Ge({
                    withdrawid: 8
                }));
                N && (w = N.data.banklist, a.value = w.length > 0 ? w[0].bankName : "", p.bankId = w.length > 0 ? w[0].bankID : 0)
            }
            _e(async () => {
                await c()
            });
            const D = () => !B.value || !localStorage.getItem("numberType") ? !1 : p.bankId == 0 ? E({
                    message: d("addCardMsg1"),
                    wordBreak: "break-word"
                }) : p.beneficiaryName.toString().trim().length == 0 ? E({
                    message: d("phEnterName"),
                    wordBreak: "break-word"
                }) : p.mobileNo.toString().trim().length == 0 ? E({
                    message: d("addCardMsg4"),
                    wordBreak: "break-word"
                }) : _(p.mobileNo, d("tel") + d("formatErr")) ? nt(localStorage.getItem("numberType"), p.mobileNo.trim().length) ? !0 : E({
                    message: d("wrongTel"),
                    wordBreak: "break-word"
                }) : void 0,
                A = Ee({
                    content: () => v(xe, {
                        type: p.type,
                        "onUpdate:type": N => p.type = N,
                        code: p.smsCode,
                        "onUpdate:code": N => p.smsCode = N,
                        onConfirm: S,
                        codeType: Te.addKBZ
                    }, null),
                    beforeClose: () => {
                        p.smsCode = ""
                    }
                });
            async function T() {
                if (D() === !0) {
                    if (p.smsCode = "", m.value) return A.open();
                    await S()
                }
            }
            async function S() {
                h(!0), await X(rt(p)) && (A.close(), o.replace({
                    name: "Withdraw",
                    query: {
                        type: "Add"
                    },
                    replace: !0
                })), h(!1)
            }

            function q() {
                o.replace({
                    name: "Withdraw",
                    query: {
                        type: "Add"
                    }
                })
            }
            return l(p, "beneficiaryName"), (N, W) => {
                const H = R("NavBar"),
                    ee = R("svg-icon");
                return i(), u("div", sd, [v(H, {
                    title: `${N.$t("addto")} KBZPay`,
                    "left-arrow": "",
                    onClickLeft: q
                }, null, 8, ["title"]), e("div", ld, [e("img", {
                    src: k(ge)("wallet", "hint")
                }, null, 8, id), e("span", null, t(N.$t("WaveTip1")), 1)]), e("div", rd, [e("div", dd, [v(ee, {
                    name: "bank"
                }), L(" " + t(N.$t("bankname")), 1)]), e("div", cd, t(a.value), 1)]), e("div", ud, [e("div", pd, [v(ee, {
                    name: "name"
                }), L(" " + t(N.$t("name")), 1)]), le(e("input", {
                    placeholder: N.$t("phEnterName"),
                    "onUpdate:modelValue": W[0] || (W[0] = P => p.beneficiaryName = P),
                    maxlength: "50",
                    onInput: W[1] || (W[1] = P => k(r)(p, "beneficiaryName")),
                    readonly: k(n)
                }, null, 40, vd), [
                    [we, p.beneficiaryName, void 0, {
                        trim: !0
                    }]
                ])]), e("div", _d, [e("div", md, [v(ee, {
                    name: "phone"
                }), L(" " + t(N.$t("tel")), 1)]), le(e("input", {
                    placeholder: N.$t("phEnterPayeeTel"),
                    "onUpdate:modelValue": W[2] || (W[2] = P => p.mobileNo = P),
                    maxlength: 12,
                    onInput: W[3] || (W[3] = P => k(s)(p, "mobileNo"))
                }, null, 40, hd), [
                    [we, p.mobileNo, void 0, {
                        trim: !0
                    }]
                ])]), e("div", {
                    class: oe(["addKBZ-btn", {
                        active: B.value
                    }]),
                    onClick: T
                }, t(N.$t("save")), 3)])
            }
        }
    });
const fd = ae(wd, [
        ["__scopeId", "data-v-ee22f671"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/wallet/Withdraw/AddKbz/index.vue"]
    ]),
    f_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: fd
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    yd = f => (Ie("data-v-9694f22e"), f = f(), Ae(), f),
    gd = {
        class: "addBankCard__container"
    },
    $d = {
        class: "addBankCard__container-content"
    },
    kd = {
        class: "addBankCard__container-content-top"
    },
    bd = {
        class: "addBankCard__container-content-top-item"
    },
    Cd = {
        class: "label"
    },
    Td = ["readonly", "placeholder"],
    Nd = {
        class: "addBankCard__container-content-top-item"
    },
    Sd = yd(() => e("div", {
        class: "label"
    }, "CPF", -1)),
    Id = ["readonly", "placeholder"],
    Ad = {
        class: "addBankCard__container-content-top-item"
    },
    Wd = {
        class: "label"
    },
    Bd = {
        class: "ar-searchbar"
    },
    Ud = {
        class: "addBankCard__container-content-top-item"
    },
    Dd = {
        class: "label"
    },
    Pd = {
        class: "accountNo"
    },
    Rd = {
        key: 0
    },
    Od = ["placeholder"],
    Md = ["placeholder"],
    Vd = {
        class: "addBankCard__container-content-btn"
    },
    Ld = {
        class: "search"
    },
    jd = te({
        __name: "index",
        setup(f) {
            const {
                getSelfCustomerServiceLink: n
            } = Lt({
                ServerType: 2
            }), {
                t: s
            } = me(), {
                setLoading: _
            } = Pe(), l = ve(), r = g(""), d = g(!1), o = l.currentRoute.value.query.fromV || "Withdraw-PIX";

            function h() {
                l.replace({
                    name: o,
                    query: {
                        type: "Add"
                    }
                })
            }
            const {
                isOpenWithdraw: w
            } = ze(), a = he({
                bankId: 0,
                accountNo: "",
                name: "",
                cpf: "",
                smsCode: "",
                type: "",
                codeType: Te.addPIX,
                pixType: ""
            }), m = g(localStorage.getItem("numberType")), p = g("");
            let B = g([]),
                c = he([]);
            const D = z(() => !(a.accountNo.trim().length == 0 || a.name.trim().length == 0 || a.cpf.trim().length == 0 || a.bankId == 0)),
                y = () => {
                    n()
                };

            function A(M) {
                M.preventDefault();
                const V = M.clipboardData.getData("text").replace(/[^\d]/g, "");
                M.target.value = V, M.target.id == "cpf" ? a.cpf = V : M.target.id == "accountNo" && (a.accountNo = V)
            }
            const T = () => {
                if (D.value) return a.name.trim().length == 0 ? E({
                    message: s("phEnterPayeeName"),
                    wordBreak: "break-word"
                }) : a.cpf.trim().length == 0 ? E({
                    message: s("enterCpf"),
                    wordBreak: "break-word"
                }) : b(a.cpf.trim()) ? a.bankId == 0 ? E({
                    message: s("tipsCpf2"),
                    wordBreak: "break-word"
                }) : a.accountNo.trim().length == 0 ? E({
                    message: s("tipsCpf3"),
                    wordBreak: "break-word"
                }) : (r.value.toUpperCase().indexOf("PHONE") != -1 || r.value.toUpperCase().indexOf("CPF") != -1) && a.accountNo.trim().length != 11 ? E({
                    message: s("tipsCpf4"),
                    wordBreak: "break-word"
                }) : r.value.toUpperCase().indexOf("CPF") != -1 && a.accountNo != a.cpf ? E({
                    message: s("pixTip1"),
                    wordBreak: "break-word"
                }) : ["EMALL", "EMAIL"].includes(r.value.toUpperCase()) && !Kt.email1.test(a.accountNo.trim()) ? E({
                    message: s(Zt.email),
                    wordBreak: "break-word"
                }) : !0 : E({
                    message: s("tipsCpf1"),
                    wordBreak: "break-word"
                })
            };
            async function S() {
                if (T() === !0) {
                    if (a.smsCode = "", w.value) return Z.open();
                    await q()
                }
            }
            async function q() {
                _(!0);
                let M = a;
                if (r.value.toUpperCase().indexOf("PHONE") != -1) {
                    const V = m.value + a.accountNo;
                    M = Object.assign({}, a, {
                        accountNo: V
                    })
                }
                await X(Va(M)) && (qe(s("addedSuccessfully")), Z.close(), a.accountNo = "", await l.replace({
                    name: o,
                    query: {
                        type: "Add"
                    },
                    replace: !0
                })), _(!1)
            }
            const N = g(!0);
            async function W() {
                const M = await X(La());
                M && M.data != null ? (N.value = !0, a.name = M.data.realName, a.cpf = M.data.idCard) : N.value = !1
            }
            async function H() {
                const M = await X(Ge({
                    withdrawid: 5
                }));
                M && (c = M.data.banklist, r.value = c.length > 0 ? c[0].bankName : "", a.bankId = c.length > 0 ? c[0].bankID : 0, B.value = c, ee())
            }
            je(p, () => {
                c.length > 0 && (B.value = c.filter(M => M.bankName.toLowerCase().indexOf(p.value.toLowerCase()) !== -1))
            });

            function ee() {
                a.accountNo = "", a.pixType = "", r.value.toUpperCase().indexOf("CPF") != -1 && (a.pixType = "cpf", a.cpf.trim().length != 0 && (a.accountNo = a.cpf))
            }
            je(d, () => {
                d.value && (p.value = "")
            });

            function P() {
                d.value = !0
            }
            const se = ({
                selectedOptions: M
            }) => {
                d.value = !1, M[0] && (r.value = M[0].bankName, a.bankId = M[0].bankID, ee())
            };

            function b(M) {
                if (M = M.replace(/[^\d]+/g, ""), M == "" || M.length != 11 || M == "00000000000" || M == "11111111111" || M == "22222222222" || M == "33333333333" || M == "44444444444" || M == "55555555555" || M == "66666666666" || M == "77777777777" || M == "88888888888" || M == "99999999999") return !1;
                let J = 0;
                for (let U = 0; U < 9; U++) J += parseInt(M.charAt(U)) * (10 - U);
                let V = 11 - J % 11;
                if ((V == 10 || V == 11) && (V = 0), V != parseInt(M.charAt(9))) return !1;
                J = 0;
                for (let U = 0; U < 10; U++) J += parseInt(M.charAt(U)) * (11 - U);
                return V = 11 - J % 11, (V == 10 || V == 11) && (V = 0), V == parseInt(M.charAt(10))
            }
            _e(async () => {
                await W(), await H()
            });
            const Z = Ee({
                content: () => v(xe, {
                    type: a.type,
                    "onUpdate:type": M => a.type = M,
                    code: a.smsCode,
                    "onUpdate:code": M => a.smsCode = M,
                    onConfirm: q,
                    codeType: Te.addPIX
                }, null),
                beforeClose: () => {
                    a.smsCode = ""
                }
            });
            return (M, J) => {
                const V = R("NavBar"),
                    U = R("svg-icon"),
                    j = R("ArSelect"),
                    x = R("van-picker"),
                    ue = R("van-popup");
                return i(), u("div", gd, [v(V, {
                    title: M.$t("paymentMethod"),
                    "left-arrow": "",
                    onClickLeft: h
                }, null, 8, ["title"]), e("div", $d, [e("h1", null, [v(U, {
                    name: "pix"
                }), L(t(M.$t("pixInfo")), 1)]), e("div", kd, [e("div", bd, [e("div", Cd, t(M.$t("payeeName")), 1), le(e("input", {
                    readonly: N.value,
                    placeholder: M.$t("phEnterPayeeName"),
                    "onUpdate:modelValue": J[0] || (J[0] = I => a.name = I)
                }, null, 8, Td), [
                    [we, a.name]
                ])]), e("div", Nd, [Sd, le(e("input", {
                    readonly: N.value,
                    placeholder: M.$t("enterCpf"),
                    "onUpdate:modelValue": J[1] || (J[1] = I => a.cpf = I),
                    maxlength: "11",
                    oninput: "value=value.replace(/\\D/g,'')",
                    onPaste: A,
                    id: "cpf"
                }, null, 40, Id), [
                    [we, a.cpf]
                ])]), e("div", Ad, [e("div", Wd, t(M.$t("pixType")), 1), e("div", Bd, [v(j, {
                    onClickSelect: P,
                    selectName: r.value
                }, null, 8, ["selectName"])])]), e("div", Ud, [e("div", Dd, t(M.$t("pixAccount")), 1), e("div", Pd, [r.value.toUpperCase().indexOf("PHONE") != -1 ? (i(), u("div", Rd, "+" + t(m.value), 1)) : $("v-if", !0), $("phone只能输入数字"), r.value.toUpperCase().indexOf("PHONE") != -1 || r.value.toUpperCase().indexOf("CPF") != -1 ? le((i(), u("input", {
                    key: 1,
                    placeholder: M.$t("enterPixAccount"),
                    "onUpdate:modelValue": J[2] || (J[2] = I => a.accountNo = I),
                    oninput: "value=value.replace(/\\D/g,'')",
                    maxlength: "11",
                    onPaste: A,
                    id: "accountNo"
                }, null, 40, Od)), [
                    [we, a.accountNo, void 0, {
                        trim: !0
                    }]
                ]) : le((i(), u("input", {
                    key: 2,
                    placeholder: M.$t("enterPixAccount"),
                    "onUpdate:modelValue": J[3] || (J[3] = I => a.accountNo = I),
                    oninput: "value=value.replace(/\\s+/g,'')",
                    maxlength: "40"
                }, null, 8, Md)), [
                    [we, a.accountNo, void 0, {
                        trim: !0
                    }]
                ])])])])]), e("div", Vd, [e("button", {
                    class: oe({
                        active: D.value
                    }),
                    onClick: S
                }, t(M.$t("save")), 3), e("div", {
                    onClick: y
                }, [v(U, {
                    name: "iconservr-r"
                }), L(t(M.$t("withdrawDialogDesc5")), 1)])]), v(ue, {
                    show: d.value,
                    "onUpdate:show": J[6] || (J[6] = I => d.value = I),
                    round: "",
                    position: "bottom"
                }, {
                    default: G(() => [e("div", Ld, [v(nn, {
                        placeholder: M.$t("searchPixType"),
                        value: p.value,
                        "onUpdate:value": J[4] || (J[4] = I => p.value = I),
                        isShowClose: !0
                    }, null, 8, ["placeholder", "value"])]), v(x, {
                        "columns-field-names": {
                            text: "bankName",
                            value: "bankID",
                            children: "children"
                        },
                        columns: k(B),
                        onCancel: J[5] || (J[5] = I => d.value = !1),
                        onConfirm: se
                    }, null, 8, ["columns"])]),
                    _: 1
                }, 8, ["show"])])
            }
        }
    });
const qd = ae(jd, [
        ["__scopeId", "data-v-9694f22e"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/wallet/Withdraw/AddPIX/index.vue"]
    ]),
    y_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: qd
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Fd = {
        class: "addtype4_C"
    },
    zd = {
        class: "addtype4_C-header"
    },
    Ed = {
        class: "addtype4_C-title"
    },
    xd = {
        class: "selectB"
    },
    Hd = {
        class: "addtype4_C-title"
    },
    Kd = {
        class: "successTip"
    },
    Zd = te({
        __name: "index",
        setup(f) {
            const {
                t: n
            } = me(), s = ve(), {
                isOpenWithdraw: _
            } = ze(), l = s.currentRoute.value.query.Type4name, r = g(!1), d = he({
                withdrawId: 22,
                mobileNo: "",
                bankId: "",
                smsCode: "",
                beneficiaryName: "",
                type: "",
                codeType: Te.addEWallet
            }), o = g({
                bankName: "",
                bankID: 0,
                reserved: ""
            });
            g(!1);
            const h = () => {
                    s.replace({
                        name: "Withdraw-RsnPay",
                        query: {
                            type: "Add",
                            Type4name: l
                        }
                    })
                },
                w = z(() => d.mobileNo);
            let a = g([]);
            async function m() {
                var A;
                const y = await X(Ge({
                    withdrawid: 22
                }));
                y && (a.value = y.data.banklist, ((A = y == null ? void 0 : y.data) == null ? void 0 : A.banklist.length) > 0 && (o.value = y.data.banklist[0], d.bankId = y.data.banklist[0].bankID))
            }
            _e(async () => {
                await m()
            });
            const p = async () => {
                    await X(rt(d)) && (qe(n("addedSuccessfully")), c.close(), s.replace({
                        name: "Withdraw",
                        query: {
                            bid: 0,
                            type: 22
                        }
                    }), s.replace({
                        name: "Withdraw-RsnPay",
                        query: {
                            type: "Add",
                            Type4name: l
                        }
                    }))
                },
                c = Ee({
                    content: () => v(xe, {
                        type: d.type,
                        "onUpdate:type": y => d.type = y,
                        code: d.smsCode,
                        "onUpdate:code": y => d.smsCode = y,
                        onConfirm: p,
                        codeType: Te.addEWallet
                    }, null),
                    beforeClose: () => {
                        d.smsCode = ""
                    }
                }),
                D = async () => {
                    if (_.value) return c.open();
                    await p()
                };
            return (y, A) => {
                const T = R("NavBar"),
                    S = R("van-field"),
                    q = R("van-toast");
                return i(), u(Q, null, [e("div", Fd, [v(T, {
                    title: k(l) + k(n)("paymentMethod"),
                    "left-arrow": "",
                    onClickLeft: h
                }, null, 8, ["title"]), e("div", zd, t(k(l)), 1), e("div", Ed, t(y.$t("bankname")), 1), e("div", xd, t(o.value.bankName), 1), $(` <van-field
			class="addtype4-input"
			v-model="activeBink.bankName"
			:readonly="true"
			disabled
			:placeholder="$t('tipSelectPls')"
		/> `), e("div", Hd, t(y.$t("walletAddress")), 1), v(S, {
                    class: "addtype4-input",
                    modelValue: d.mobileNo,
                    "onUpdate:modelValue": A[0] || (A[0] = N => d.mobileNo = N),
                    modelModifiers: {
                        trim: !0
                    },
                    placeholder: y.$t("phEnter") + y.$t("walletAddress")
                }, null, 8, ["modelValue", "placeholder"]), e("div", {
                    class: oe(["sumbitBtn", {
                        disable: !w.value
                    }]),
                    onClick: D
                }, t(y.$t("save")), 3), v(q, {
                    show: r.value,
                    "onUpdate:show": A[1] || (A[1] = N => r.value = N)
                }, {
                    message: G(() => [e("div", Kd, [e("div", null, t(y.$t("addedSuccessfully")), 1)])]),
                    _: 1
                }, 8, ["show"])]), $(` <van-popup v-model:show="showPicker" round position="bottom">
		<van-picker
			:columns="originalBankList"
			:columns-field-names="customFieldName"
			@cancel="showPicker = false"
			@confirm="onConfirm"
		/>
	</van-popup> `)], 2112)
            }
        }
    });
const Gd = ae(Zd, [
        ["__scopeId", "data-v-81838f32"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/wallet/Withdraw/AddRsnPay/index.vue"]
    ]),
    g_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Gd
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Qd = {
        class: "addtype4_C"
    },
    Yd = {
        class: "addtype4_C-header"
    },
    Xd = {
        class: "addtype4_C-title"
    },
    Jd = {
        class: "addtype4_C-title"
    },
    ec = {
        class: "selectB"
    },
    tc = {
        class: "addtype4_C-title"
    },
    ac = {
        class: "addtype4_C-title"
    },
    nc = {
        class: "successTip"
    },
    oc = te({
        __name: "index",
        setup(f) {
            const {
                iseditor: n,
                onLoad: s,
                makeTxt: _
            } = Oe(), {
                t: l
            } = me(), r = ve(), {
                isOpenWithdraw: d
            } = ze(), o = r.currentRoute.value.query.Type4name, h = Number(r.currentRoute.value.query.withdrawType), w = g(!1), a = he({
                withdrawId: h,
                mobileNo: "",
                bankId: "",
                smsCode: "",
                beneficiaryName: "",
                type: "",
                codeType: Te.addEWallet
            }), m = g({
                bankName: "",
                bankID: 0,
                reserved: ""
            }), p = g(!1), B = () => {
                r.replace({
                    name: "Withdraw-Type4",
                    query: {
                        type: "Add",
                        Type4name: o,
                        withdrawType: h
                    }
                })
            }, c = {
                text: "bankName",
                value: "bankID"
            }, D = z(() => a.mobileNo && a.bankId && a.beneficiaryName), y = {}.VITE_ADDTYPE4_ONLY_NUM === "1", A = z(() => y || [23, 24].includes(h) ? "digit" : "text");
            let T = g([]);
            async function S() {
                const F = await X(Ge({
                    withdrawid: h
                }));
                F && (T.value = F.data.banklist, [23, 24].includes(h) && (m.value = F.data.banklist[0], a.bankId = F.data.banklist[0].bankID))
            }
            _e(async () => {
                await S()
            });
            const q = async () => {
                    console.log("confirm", a, A), await X(rt({ ...a
                    })) && (qe(l("addedSuccessfully")), W.close(), r.replace({
                        name: "Withdraw-Type4",
                        query: {
                            type: "Add",
                            Type4name: o,
                            withdrawType: h
                        }
                    }))
                },
                W = Ee({
                    content: () => v(xe, {
                        type: a.type,
                        "onUpdate:type": F => a.type = F,
                        code: a.smsCode,
                        "onUpdate:code": F => a.smsCode = F,
                        onConfirm: q,
                        codeType: Te.addEWallet
                    }, null),
                    beforeClose: () => {
                        a.smsCode = ""
                    }
                }),
                H = F => {
                    let Z = { ...F.selectedOptions[0]
                    };
                    m.value = Z, a.bankId = Z.bankID, p.value = !1
                };

            function ee(F) {
                return /^[A-Za-z\d]{8,15}$/.test(F) ? !0 : (E({
                    message: l("account") + l("formatErr"),
                    wordBreak: "break-word"
                }), !1)
            }

            function P(F, Z) {
                return /^[0-9]{8,15}$/.test(F) ? !0 : (E({
                    message: Z,
                    wordBreak: "break-word"
                }), !1)
            }
            const se = () => {
                    if (console.log("onlyNum", y), !(a.mobileNo.toString().trim().length > 0 && !(y ? P(a.mobileNo, l("account") + l("formatErr")) : ee(a.mobileNo)))) return !0
                },
                b = async () => {
                    if (se() === !0) {
                        if (d.value) return W.open();
                        await q()
                    }
                };
            return s(a, "beneficiaryName"), (F, Z) => {
                const M = R("NavBar"),
                    J = R("van-field"),
                    V = R("van-toast"),
                    U = R("van-picker"),
                    j = R("van-popup");
                return i(), u(Q, null, [e("div", Qd, [v(M, {
                    title: k(o) + " " + k(l)("paymentMethod"),
                    "left-arrow": "",
                    onClickLeft: B
                }, null, 8, ["title"]), e("div", Yd, t(k(o)), 1), k(h) == 4 ? (i(), u(Q, {
                    key: 0
                }, [e("div", Xd, t(F.$t("selectType")), 1), v(J, {
                    class: "addtype4-input",
                    modelValue: m.value.bankName,
                    "onUpdate:modelValue": Z[0] || (Z[0] = x => m.value.bankName = x),
                    readonly: !0,
                    "right-icon": "arrow-down",
                    placeholder: F.$t("tipSelectPls"),
                    onClick: Z[1] || (Z[1] = x => p.value = !0)
                }, null, 8, ["modelValue", "placeholder"])], 64)) : (i(), u(Q, {
                    key: 1
                }, [e("div", Jd, t(F.$t("bankname")), 1), e("div", ec, t(m.value.bankName), 1)], 64)), e("div", tc, t(F.$t("name")), 1), v(J, {
                    class: "addtype4-input",
                    modelValue: a.beneficiaryName,
                    "onUpdate:modelValue": Z[2] || (Z[2] = x => a.beneficiaryName = x),
                    maxlength: 50,
                    placeholder: F.$t("phEnter") + F.$t("name"),
                    onInput: Z[3] || (Z[3] = x => k(_)(a, "beneficiaryName")),
                    readonly: k(n)
                }, null, 8, ["modelValue", "placeholder", "readonly"]), e("div", ac, t(F.$t("account")), 1), v(J, {
                    class: "addtype4-input",
                    modelValue: a.mobileNo,
                    "onUpdate:modelValue": Z[4] || (Z[4] = x => a.mobileNo = x),
                    modelModifiers: {
                        trim: !0
                    },
                    maxlength: 15,
                    type: A.value,
                    placeholder: F.$t("phEnter") + F.$t("account")
                }, null, 8, ["modelValue", "type", "placeholder"]), e("div", {
                    class: oe(["sumbitBtn", {
                        disable: !D.value
                    }]),
                    onClick: b
                }, t(F.$t("save")), 3), v(V, {
                    show: w.value,
                    "onUpdate:show": Z[5] || (Z[5] = x => w.value = x)
                }, {
                    message: G(() => [e("div", nc, [e("div", null, t(F.$t("addedSuccessfully")), 1)])]),
                    _: 1
                }, 8, ["show"])]), v(j, {
                    show: p.value,
                    "onUpdate:show": Z[7] || (Z[7] = x => p.value = x),
                    round: "",
                    position: "bottom"
                }, {
                    default: G(() => [v(U, {
                        columns: k(T),
                        "columns-field-names": c,
                        onCancel: Z[6] || (Z[6] = x => p.value = !1),
                        onConfirm: H
                    }, null, 8, ["columns"])]),
                    _: 1
                }, 8, ["show"])], 64)
            }
        }
    });
const sc = ae(oc, [
        ["__scopeId", "data-v-497422b6"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/wallet/Withdraw/AddType4/index.vue"]
    ]),
    $_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: sc
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    lc = {
        class: "addUSDT__container"
    },
    ic = {
        class: "addUSDT__container-content"
    },
    rc = {
        class: "addUSDT__container-content-top"
    },
    dc = ["src"],
    cc = {
        class: "addUSDT__container-content-item"
    },
    uc = {
        class: "label"
    },
    pc = {
        class: "ar-searchbar"
    },
    vc = {
        class: "addUSDT__container-content-item"
    },
    _c = {
        class: "label"
    },
    mc = {
        class: "input"
    },
    hc = ["placeholder", "maxlength"],
    wc = {
        class: "addUSDT__container-content-item"
    },
    fc = {
        class: "label"
    },
    yc = ["placeholder"],
    gc = {
        class: "addUSDT__container-content-btn"
    },
    $c = te({
        __name: "index",
        setup(f) {
            const {
                t: n
            } = me(), {
                isOpenWithdraw: s
            } = ze(), {
                setLoading: _
            } = Pe(), l = ve(), r = l.currentRoute.value.query.fromV || "Withdraw-USDT";

            function d() {
                l.replace({
                    name: r,
                    query: {
                        type: "Add"
                    }
                })
            }
            const o = g(!1);
            let h = he([]);
            async function w() {
                const W = await X(Ge({
                    withdrawid: 3
                }));
                W && (h = W.data.banklist, a.value = h.length > 0 ? h[0].bankName : "", c.bankid = h.length > 0 ? h[0].bankID : 0)
            }
            const a = g(""),
                m = ({
                    selectedOptions: W
                }) => {
                    o.value = !1, a.value = W[0].bankName, c.bankid = W[0].bankID
                };

            function p() {
                o.value = !0
            }
            const B = z(() => a.value.toUpperCase().indexOf("TRC") != -1 ? 36 : a.value.toUpperCase().indexOf("ERC") != -1 ? 46 : 100),
                c = he({
                    withdrawid: 3,
                    bankid: 0,
                    usdtaddress: "",
                    smsCode: "",
                    usdtRemarkName: "",
                    type: "",
                    codeType: Te.addUSDT
                }),
                D = W => {
                    const H = W.target;
                    c.usdtaddress = H.value.replace(/[^\w\/]/ig, "")
                },
                y = z(() => !(c.usdtRemarkName.trim().length == 0 || c.bankid == 0 || c.usdtaddress.trim().length == 0)),
                A = () => {
                    if (y.value) return c.bankid == 0 ? E({
                        message: n("onConfirmMsg1"),
                        wordBreak: "break-word"
                    }) : c.usdtaddress.toString().trim().length == 0 ? E({
                        message: n("onConfirmMsg2"),
                        wordBreak: "break-word"
                    }) : c.usdtaddress.trim().length < 30 ? E({
                        message: n("onConfirmMsg4"),
                        wordBreak: "break-word"
                    }) : a.value.toUpperCase().indexOf("TRC") != -1 && (c.usdtaddress.trim().slice(0, 1) != "T" || c.usdtaddress.trim().length > 36) ? E({
                        message: n("onConfirmMsg5"),
                        wordBreak: "break-word"
                    }) : a.value.toUpperCase().indexOf("ERC") != -1 && (c.usdtaddress.trim().slice(0, 2) != "0x" || c.usdtaddress.trim().length > 46) ? E({
                        message: n("onConfirmMsg5"),
                        wordBreak: "break-word"
                    }) : c.usdtRemarkName.toString().trim().length == 0 ? E({
                        message: n("onConfirmMsg3"),
                        wordBreak: "break-word"
                    }) : !0
                };
            async function T() {
                if (A() !== !0) return;
                _(!0), await X(ja(c)) && (qe(n("addedSuccessfully")), q.close(), await l.replace({
                    name: r,
                    query: {
                        type: "Add"
                    },
                    replace: !0
                })), _(!1)
            }
            _e(async () => {
                await w()
            });
            const q = Ee({
                content: () => v(xe, {
                    type: c.type,
                    "onUpdate:type": W => c.type = W,
                    code: c.smsCode,
                    "onUpdate:code": W => c.smsCode = W,
                    onConfirm: T,
                    codeType: c.codeType
                }, null),
                beforeClose: () => {
                    c.smsCode = ""
                }
            });
            async function N() {
                if (c.smsCode = "", A() === !0) {
                    if (s.value) return q.open();
                    await T()
                }
            }
            return (W, H) => {
                const ee = R("NavBar"),
                    P = R("svg-icon"),
                    se = R("ArSelect"),
                    b = R("van-picker"),
                    F = R("van-popup");
                return i(), u("div", lc, [v(ee, {
                    title: W.$t("titleAddUSDTAddr"),
                    "left-arrow": "",
                    onClickLeft: d
                }, null, 8, ["title"]), e("div", ic, [e("div", rc, [e("img", {
                    src: k(ge)("wallet", "hint")
                }, null, 8, dc), e("span", null, t(W.$t("tipBindUrOwnUSDEAddrForFundSafety")), 1)]), e("div", cc, [e("div", uc, [v(P, {
                    name: "usdt1",
                    class: "icon"
                }), L(" " + t(W.$t("selectMainNetwork")), 1)]), e("div", pc, [v(se, {
                    onClickSelect: p,
                    selectName: a.value
                }, null, 8, ["selectName"])])]), e("div", vc, [e("div", _c, [v(P, {
                    name: "usdt2",
                    class: "icon"
                }), L(" " + t(W.$t("usedAddr")), 1)]), e("div", mc, [le(e("input", {
                    placeholder: W.$t("phEnterUSDTAddr"),
                    maxlength: B.value,
                    "onUpdate:modelValue": H[0] || (H[0] = Z => c.usdtaddress = Z),
                    onInput: D
                }, null, 40, hc), [
                    [we, c.usdtaddress]
                ])])]), e("div", wc, [e("div", fc, [v(P, {
                    name: "usdt3",
                    class: "icon"
                }), L(" " + t(W.$t("addressAlias")), 1)]), le(e("input", {
                    placeholder: W.$t("phEnterUSDTRemarks"),
                    maxlength: "20",
                    "onUpdate:modelValue": H[1] || (H[1] = Z => c.usdtRemarkName = Z)
                }, null, 8, yc), [
                    [we, c.usdtRemarkName]
                ])]), e("div", gc, [e("button", {
                    class: oe({
                        active: y.value
                    }),
                    onClick: N
                }, t(W.$t("save")), 3)])]), v(F, {
                    show: o.value,
                    "onUpdate:show": H[3] || (H[3] = Z => o.value = Z),
                    round: "",
                    position: "bottom"
                }, {
                    default: G(() => [v(b, {
                        "columns-field-names": {
                            text: "bankName",
                            value: "bankID",
                            children: "children"
                        },
                        columns: k(h),
                        onCancel: H[2] || (H[2] = Z => o.value = !1),
                        onConfirm: m
                    }, null, 8, ["columns"])]),
                    _: 1
                }, 8, ["show"])])
            }
        }
    });
const kc = ae($c, [
        ["__scopeId", "data-v-24736190"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/wallet/Withdraw/AddUSDT/index.vue"]
    ]),
    k_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: kc
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    gt = document.createElement("canvas");
gt.getContext("2d");
gt.width = 1920;
gt.height = 1080;
const Jt = f => (Ie("data-v-8ced09ab"), f = f(), Ae(), f),
    bc = {
        class: "addupi_C"
    },
    Cc = {
        class: "addupi_C-header wallet_18"
    },
    Tc = Jt(() => e("div", {
        class: "addupi_C-title"
    }, "UPI Name", -1)),
    Nc = {
        class: "addupi_C-title"
    },
    Sc = {
        class: "addupi_C_number"
    },
    Ic = {
        class: "tip"
    },
    Ac = Jt(() => e("div", {
        class: "addupi_C-title"
    }, "UPI ID", -1)),
    Wc = {
        class: "addupi_C-title"
    },
    Bc = te({
        __name: "index",
        setup(f) {
            const n = ve(),
                s = We(),
                {
                    isOpenWithdraw: _
                } = ze(),
                l = Re(),
                r = g("91"),
                d = g(""),
                {
                    t: o
                } = me(),
                h = g("");
            g([]);
            const w = g(),
                {
                    iseditor: a,
                    onLoad: m,
                    makeTxt: p
                } = Oe(),
                B = () => {
                    n.replace({
                        name: "Withdraw-Upi",
                        query: {
                            type: "Add",
                            bid: s.query.bid || ""
                        }
                    })
                },
                c = he({
                    beneficiaryName: "",
                    accountNo: "",
                    smsCode: "",
                    type: "",
                    bankCode: "",
                    categoryId: 2,
                    mobileNo: "",
                    codeType: Te.addNewUPI_N,
                    confirmAccountNo: ""
                }),
                D = () => {
                    c.smsCode = ""
                },
                y = b => (b.preventDefault(), !1),
                A = Ee({
                    content: () => v(xe, {
                        type: c.type,
                        "onUpdate:type": b => c.type = b,
                        code: c.smsCode,
                        "onUpdate:code": b => c.smsCode = b,
                        onConfirm: P,
                        codeType: c.codeType
                    }, null),
                    beforeClose: D
                });

            function T(b) {
                const F = b.target,
                    Z = /[^0-9]/g;
                F.value = F.value.replace(Z, "")
            }
            const S = b => {
                c.accountNo = b.target.value.replace(/[\u4e00-\u9fa5]/g, "")
            };

            function q(b) {
                var J;
                const F = sessionStorage.getItem("areaPhoneLenList");
                let M = (J = JSON.parse(F).find(V => b.indexOf(V.area.replace("+", "")) == 0)) == null ? void 0 : J.area.replace("+", "");
                M && (r.value = M, d.value = b.substring(M.length))
            }
            const N = z(() => c.beneficiaryName && c.accountNo && d && r),
                W = g(!1),
                H = async () => {
                    const b = await X(zt());
                    h.value = (b == null ? void 0 : b.data) || "", h.value != "" && q(h.value)
                },
                ee = async () => {
                    if (!l.getNeedKycValid) return !1;
                    const b = await X(Fa({
                        categoryId: 2,
                        accountNo: c.accountNo
                    }));
                    return b ? (b.data && E({
                        message: o("code254"),
                        wordBreak: "break-word"
                    }), b.data) : !1
                },
                P = async () => {
                    const {
                        confirmAccountNo: b,
                        ...F
                    } = c;
                    if (W.value) return;
                    W.value = !0;
                    const Z = await X(qa(F));
                    W.value = !1, Z && (qe(o("addedSuccessfully")), A.close(), await n.replace({
                        name: "Withdraw-Upi",
                        query: {
                            bid: s.query.bid || ""
                        }
                    }))
                };
            m(c, "beneficiaryName");
            const se = async () => {
                const b = /^[a-zA-Z0-9]([a-zA-Z0-9._-]*[a-zA-Z0-9])?@[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)*$/;
                if (!c.mobileNo) return E(o("pphone"));
                if (!nt(r.value, `${c.mobileNo}`.trim().length)) return E({
                    message: o("wrongTel"),
                    wordBreak: "break-word"
                });
                if (!b.test(c.accountNo)) return E(o("UPIID"));
                if (!b.test(c.confirmAccountNo)) return E(o("confirmAccountNo"));
                if (c.accountNo !== c.confirmAccountNo) return E(o("UPIIDNotSame"));
                if (!await ee()) {
                    if (_.value) return A.open();
                    P()
                }
            };
            return Mt(w, () => {
                w.value.close()
            }), H(), (b, F) => {
                const Z = R("NavBar"),
                    M = R("svg-icon"),
                    J = R("van-field"),
                    V = R("van-icon");
                return i(), u("div", bc, [v(Z, {
                    title: b.$t("paymentMethod"),
                    "left-arrow": "",
                    onClickLeft: B
                }, null, 8, ["title"]), e("div", Cc, [v(M, {
                    name: "upi"
                }), L(t(b.$t("UPIInformation")), 1)]), Tc, v(J, {
                    class: "upi-input",
                    modelValue: c.beneficiaryName,
                    "onUpdate:modelValue": F[0] || (F[0] = U => c.beneficiaryName = U),
                    modelModifiers: {
                        trim: !0
                    },
                    maxlength: 30,
                    placeholder: b.$t("phEnterUPIName"),
                    readonly: k(a),
                    onInput: F[1] || (F[1] = U => k(p)(c, "beneficiaryName")),
                    rules: [{
                        required: !0,
                        message: b.$t("phEnterUPIName")
                    }]
                }, null, 8, ["modelValue", "placeholder", "readonly", "rules"]), e("div", Nc, t(b.$t("phoneN")), 1), e("div", Sc, [v(J, {
                    class: "upi-input number",
                    modelValue: c.mobileNo,
                    "onUpdate:modelValue": F[2] || (F[2] = U => c.mobileNo = U),
                    modelModifiers: {
                        number: !0,
                        trim: !0
                    },
                    type: "text",
                    onInput: T,
                    maxlength: k(Et)(r.value),
                    placeholder: b.$t("plsEnterTel")
                }, null, 8, ["modelValue", "maxlength", "placeholder"])]), e("div", Ic, [v(V, {
                    name: "warning-o",
                    size: "14"
                }), L(t(b.$t("upiTip1")), 1)]), Ac, v(J, {
                    class: "upi-input",
                    modelValue: c.accountNo,
                    "onUpdate:modelValue": F[3] || (F[3] = U => c.accountNo = U),
                    modelModifiers: {
                        trim: !0
                    },
                    maxlength: 30,
                    type: "text",
                    onInput: S,
                    placeholder: b.$t("phEnterUPIID")
                }, null, 8, ["modelValue", "placeholder"]), e("div", Wc, t(b.$t("confirm")) + " UPI ID", 1), v(J, {
                    onPaste: y,
                    class: "upi-input",
                    modelValue: c.confirmAccountNo,
                    "onUpdate:modelValue": F[4] || (F[4] = U => c.confirmAccountNo = U),
                    modelModifiers: {
                        trim: !0
                    },
                    maxlength: 30,
                    type: "text",
                    placeholder: b.$t("phEnterUPIID")
                }, null, 8, ["modelValue", "placeholder"]), e("div", {
                    class: oe(["bind-bank-sumbit", {
                        disable: !N.value
                    }]),
                    onClick: se
                }, t(b.$t("save")), 3)])
            }
        }
    });
const Uc = ae(Bc, [
        ["__scopeId", "data-v-8ced09ab"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/wallet/Withdraw/AddUpi/index.vue"]
    ]),
    b_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Uc
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Dc = {
        class: "addKBZ"
    },
    Pc = {
        class: "addKBZ-top"
    },
    Rc = ["src"],
    Oc = {
        class: "addKBZ-item"
    },
    Mc = {
        class: "label"
    },
    Vc = {
        class: "selectB"
    },
    Lc = {
        class: "addKBZ-item"
    },
    jc = {
        class: "label"
    },
    qc = ["placeholder", "readonly"],
    Fc = {
        class: "addKBZ-item"
    },
    zc = {
        class: "label"
    },
    Ec = ["placeholder"],
    xc = te({
        __name: "index",
        setup(f) {
            const {
                iseditor: n,
                onInput: s,
                checkAccoutNo: _,
                onLoad: l,
                makeTxt: r
            } = Oe(), {
                t: d
            } = me(), o = ve(), {
                setLoading: h
            } = Pe(), {
                isOpenWithdraw: w
            } = ze();
            let a = he([]);
            const m = g(""),
                p = he({
                    smsCode: "",
                    withdrawId: 6,
                    bankId: 0,
                    mobileNo: "",
                    beneficiaryName: "",
                    type: "",
                    codeType: Te.addWave
                }),
                B = z(() => !(p.mobileNo.trim().length == 0 || p.bankId == 0 || p.beneficiaryName.trim().length == 0)),
                c = () => p.bankId == 0 ? E({
                    message: d("addCardMsg1"),
                    wordBreak: "break-word"
                }) : p.beneficiaryName.toString().trim().length == 0 ? E({
                    message: d("phEnterName"),
                    wordBreak: "break-word"
                }) : p.mobileNo.toString().trim().length == 0 ? E({
                    message: d("addCardMsg4"),
                    wordBreak: "break-word"
                }) : _(p.mobileNo, d("tel") + d("formatErr")) ? nt(localStorage.getItem("numberType"), p.mobileNo.trim().length) ? !0 : E({
                    message: d("wrongTel"),
                    wordBreak: "break-word"
                }) : void 0,
                y = Ee({
                    content: () => v(xe, {
                        type: p.type,
                        "onUpdate:type": N => p.type = N,
                        code: p.smsCode,
                        "onUpdate:code": N => p.smsCode = N,
                        onConfirm: T,
                        codeType: Te.addWave
                    }, null),
                    beforeClose: () => {
                        p.smsCode = ""
                    }
                });
            async function A() {
                if (!B.value) return !1;
                if (c() === !0) {
                    if (!localStorage.getItem("numberType")) return !1;
                    if (p.smsCode = "", w.value) return y.open();
                    await T()
                }
            }
            async function T() {
                h(!0), await X(rt(p)) && (y.close(), o.replace({
                    name: "Withdraw",
                    query: {
                        type: "Add"
                    },
                    replace: !0
                })), h(!1)
            }
            async function S() {
                const N = await X(Ge({
                    withdrawid: 6
                }));
                N && (a = N.data.banklist, m.value = a.length > 0 ? a[0].bankName : "", p.bankId = a.length > 0 ? a[0].bankID : 0)
            }
            S();

            function q() {
                o.replace({
                    name: "Withdraw",
                    query: {
                        type: "Add"
                    }
                })
            }
            return l(p, "beneficiaryName"), (N, W) => {
                const H = R("NavBar"),
                    ee = R("svg-icon");
                return i(), u("div", Dc, [v(H, {
                    title: N.$t("addWaveType"),
                    "left-arrow": "",
                    onClickLeft: q
                }, null, 8, ["title"]), e("div", Pc, [e("img", {
                    src: k(ge)("wallet", "hint")
                }, null, 8, Rc), e("span", null, t(N.$t("WaveTip1")), 1)]), e("div", Oc, [e("div", Mc, [v(ee, {
                    name: "bankName"
                }), L(" " + t(N.$t("bankname")), 1)]), e("div", Vc, t(m.value), 1)]), e("div", Lc, [e("div", jc, [v(ee, {
                    name: "user"
                }), L(" " + t(N.$t("name")), 1)]), le(e("input", {
                    placeholder: N.$t("phEnterName"),
                    "onUpdate:modelValue": W[0] || (W[0] = P => p.beneficiaryName = P),
                    maxlength: "50",
                    onInput: W[1] || (W[1] = P => k(r)(p, "beneficiaryName")),
                    readonly: k(n)
                }, null, 40, qc), [
                    [we, p.beneficiaryName, void 0, {
                        trim: !0
                    }]
                ])]), e("div", Fc, [e("div", zc, [v(ee, {
                    name: "phone"
                }), L(" " + t(N.$t("tel")), 1)]), le(e("input", {
                    placeholder: N.$t("phEnterPayeeTel"),
                    "onUpdate:modelValue": W[2] || (W[2] = P => p.mobileNo = P),
                    maxlength: 12,
                    type: "digit",
                    onInput: W[3] || (W[3] = P => k(s)(p, "mobileNo"))
                }, null, 40, Ec), [
                    [we, p.mobileNo, void 0, {
                        trim: !0
                    }]
                ])]), e("div", {
                    class: oe(["addKBZ-btn", {
                        active: B.value
                    }]),
                    onClick: A
                }, t(N.$t("save")), 3)])
            }
        }
    });
const Hc = ae(xc, [
        ["__scopeId", "data-v-8c64dafa"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/wallet/Withdraw/AddWave/index.vue"]
    ]),
    C_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Hc
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    ea = f => (Ie("data-v-9ed9b8ef"), f = f(), Ae(), f),
    Kc = {
        class: "bankCard__container"
    },
    Zc = {
        key: 0,
        class: "bankCard__container-content"
    },
    Gc = {
        class: "bankCard__container-content__card"
    },
    Qc = ea(() => e("div", {
        class: "bankCard__container-content__card-top"
    }, null, -1)),
    Yc = {
        class: "bankCard__container-content__card-mid"
    },
    Xc = {
        class: "line"
    },
    Jc = {
        class: "left"
    },
    eu = {
        class: "right"
    },
    tu = {
        class: "line"
    },
    au = {
        class: "left"
    },
    nu = {
        class: "right"
    },
    ou = {
        class: "line"
    },
    su = {
        class: "left"
    },
    lu = {
        class: "right"
    },
    iu = {
        class: "line"
    },
    ru = ea(() => e("div", {
        class: "left"
    }, "IFSCode", -1)),
    du = {
        class: "right"
    },
    cu = {
        key: 1,
        class: "bankCard__container-default"
    },
    uu = te({
        __name: "index",
        setup(f) {
            const {
                setLoading: n
            } = Pe(), s = ve(), _ = Xe(), l = z(() => _.getWithdrawal), r = g(!1), d = z(() => _.getWithdrawal.bid.toString()), o = g([]);

            function h() {
                s.replace({
                    name: "Withdraw",
                    query: {
                        bid: d.value
                    }
                })
            }
            const w = he({
                bid: _.getWithdrawal.bid,
                withdrawid: _.getWithdrawal.type
            });

            function a(c) {
                s.replace({
                    name: "Withdraw",
                    query: {
                        bid: c.bid
                    }
                })
            }
            async function m() {
                r.value = !1, n(!0), await X(za(w)) && (w.bid == l.value.bid && (l.value.bid = 0), _.setWithdrawal({ ...l.value
                }), await B()), n(!1)
            }
            const p = he({
                withdrawid: _.getWithdrawal.type
            });
            async function B() {
                n(!0);
                const c = await X(Ze(p));
                c && (o.value = c.data.withdrawalslist, c.data.withdrawalslist.length > 0 && _.getWithdrawal.bid == 0 || c.data.withdrawalslist.length == 1 ? l.value.bid = c.data.withdrawalslist[0].bid : c.data.withdrawalslist.length == 0 && (l.value.bid = 0), _.setWithdrawal({ ...l.value
                }), _.setWithdrawalslist(c.data.withdrawalslist)), n(!1)
            }
            return _e(async () => {
                console.log("type", s.currentRoute.value.query), s.currentRoute.value.query.type == "Add" ? await B() : o.value = _.getWithdrawalslist
            }), (c, D) => {
                const y = R("NavBar"),
                    A = R("van-radio"),
                    T = R("van-radio-group"),
                    S = Fe("lazy");
                return i(), u("div", Kc, [v(y, {
                    title: c.$t("bankCard"),
                    "left-arrow": "",
                    onClickLeft: h
                }, null, 8, ["title"]), o.value.length > 0 ? (i(), u("div", Zc, [(i(!0), u(Q, null, $e(o.value, q => (i(), u("div", {
                    class: "bankCard__container-content__item",
                    key: q.bid
                }, [v(T, {
                    modelValue: d.value,
                    "onUpdate:modelValue": D[0] || (D[0] = N => d.value = N)
                }, {
                    default: G(() => [e("div", Gc, [Qc, e("div", Yc, [e("div", Xc, [e("div", Jc, t(c.$t("bankname")), 1), e("div", eu, t(q.bankName), 1)]), $(` <div class="line" v-if="item.beneficiaryName">
								<div class="left">{{ $t('payeename') }}</div>
								<div class="right">{{ item.beneficiaryName }}</div>
							</div> `), e("div", tu, [e("div", au, t(c.$t("bankcardNo")), 1), e("div", nu, t(q.accountNo), 1)]), e("div", ou, [e("div", su, t(c.$t("tel")), 1), e("div", lu, t(q.mobileNo), 1)]), e("div", iu, [ru, e("div", du, t(q.ifsCode), 1)])]), e("div", null, [v(A, {
                        name: `${q.bid.toString()}`,
                        "icon-size": "18px",
                        onClick: N => a(q)
                    }, {
                        default: G(() => [L(t(c.$t("select")), 1)]),
                        _: 2
                    }, 1032, ["name", "onClick"])])])]),
                    _: 2
                }, 1032, ["modelValue"])]))), 128))])) : (i(), u("div", cu, [v(Je, null, {
                    text: G(() => [e("span", null, t(c.$t("noPaymentMethodsYet")), 1)]),
                    _: 1
                })])), v(ct, {
                    type: 1
                }), v(_t, {
                    show: r.value,
                    "onUpdate:show": D[2] || (D[2] = q => r.value = q),
                    onConfirm: m,
                    "show-cancel-btn": !0,
                    title: c.$t("tipCanNotRetrivedAfterDeleted"),
                    confirmText: c.$t("confirmDelete"),
                    cancelText: c.$t("cancel")
                }, {
                    content: G(() => [le(e("img", {
                        class: "dialog__content-bottom",
                        onClick: D[1] || (D[1] = q => r.value = !1)
                    }, null, 512), [
                        [S, k(it)("main", "close")]
                    ])]),
                    _: 1
                }, 8, ["show", "title", "confirmText", "cancelText"])])
            }
        }
    });
const pu = ae(uu, [
        ["__scopeId", "data-v-9ed9b8ef"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/wallet/Withdraw/BankCard/index.vue"]
    ]),
    T_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: pu
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    vu = {
        class: "item"
    },
    _u = {
        key: 0,
        class: "line"
    },
    mu = te({
        __name: "progress",
        props: {
            state: {
                type: Number,
                required: !0
            },
            isAppealCompleted: {
                type: Boolean,
                required: !1
            }
        },
        setup(f) {
            const n = f,
                {
                    t: s
                } = me(),
                _ = [{
                    title: s("c2cState11"),
                    icon: "1"
                }, {
                    title: s("c2cState13"),
                    icon: "2"
                }, {
                    title: s("c2cTip30"),
                    icon: "3"
                }, {
                    title: s("c2cState4"),
                    icon: "4"
                }],
                l = [{
                    title: s("c2cTip32"),
                    icon: "1"
                }, {
                    title: s("c2cTip33"),
                    icon: "2"
                }, {
                    title: s("c2cState4"),
                    icon: "3"
                }],
                r = [{
                    title: s("c2cTip32"),
                    icon: "1"
                }, {
                    title: s("c2cTip33"),
                    icon: "2"
                }, {
                    title: s("c2cTip9"),
                    icon: "4"
                }],
                d = z(() => [1, 9, 11, 13].includes(n.state) ? _ : [3].includes(n.state) ? l : [5].includes(n.state) ? r : n.state == 4 ? n.isAppealCompleted ? l : _ : []);

            function o(h) {
                let w = [];
                switch (n.state) {
                    case 1:
                    case 9:
                        w = [!0, !0, !0, !1];
                        break;
                    case 4:
                        w = [!0, !0, !0, !0];
                        break;
                    case 11:
                        w = [!0, !1, !1, !1];
                        break;
                    case 13:
                        w = [!0, !0, !1, !1];
                        break;
                    case 3:
                        w = [!0, !0, !1];
                        break;
                    case 5:
                        w = [!0, !0, !0];
                        break
                }
                return w[h]
            }
            return (h, w) => d.value.length > 0 ? (i(), u("div", {
                key: 0,
                class: oe(["progress", [`state_${h.state}`, {
                    isAppealCompleted: h.isAppealCompleted
                }]])
            }, [(i(!0), u(Q, null, $e(d.value, (a, m) => (i(), u(Q, null, [e("div", vu, [e("span", {
                class: oe(`icon${o(m)?a.icon+"_a":a.icon}`)
            }, null, 2), e("h6", null, t(a.title), 1)]), m < d.value.length - 1 ? (i(), u("div", _u)) : $("v-if", !0)], 64))), 256))], 2)) : $("v-if", !0)
        }
    });
const ta = ae(mu, [
        ["__scopeId", "data-v-90f50022"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Wallet/Withdraw/progress.vue"]
    ]),
    hu = f => (Ie("data-v-ced8750d"), f = f(), Ae(), f),
    wu = {
        class: "c2cDetail__CO"
    },
    fu = {
        class: "top"
    },
    yu = {
        class: "container"
    },
    gu = {
        key: 0,
        class: "time"
    },
    $u = {
        key: 1,
        class: "time2"
    },
    ku = {
        class: "head"
    },
    bu = {
        class: "tip2"
    },
    Cu = {
        class: "tip2"
    },
    Tu = {
        key: 0
    },
    Nu = {
        key: 0,
        class: "operate"
    },
    Su = {
        class: "order-q"
    },
    Iu = {
        class: "y"
    },
    Au = {
        class: "order-q"
    },
    Wu = {
        class: "b"
    },
    Bu = hu(() => e("div", {
        class: "line"
    }, null, -1)),
    Uu = {
        class: "tip"
    },
    Du = te({
        __name: "c2cDetailOther",
        props: {
            OrderDetail: {
                type: null,
                required: !0
            },
            orderNo: {
                type: String,
                required: !0
            }
        },
        emits: ["update:OrderDetail", "update:orderNo"],
        setup(f, {
            emit: n
        }) {
            const s = f,
                _ = ve(),
                {
                    t: l
                } = me(),
                {
                    OrderDetail: r,
                    orderNo: d
                } = ht(s, n),
                o = {
                    2: {
                        title: l("c2cState11"),
                        tip1: l("c2cWTip1"),
                        tip2: l("c2cWTip6"),
                        tip3: l("c2cTip31")
                    },
                    11: {
                        title: l("c2cState11"),
                        tip1: l("c2cWTip1"),
                        tip2: l("c2cWTip2"),
                        tip3: l("c2cWTip3")
                    },
                    12: {
                        title: l("c2cState11"),
                        tip1: l("c2cWTip1"),
                        tip2: l("c2cWTip2"),
                        tip3: l("c2cWTip3")
                    }
                },
                h = z(() => o[r.value.state]),
                w = () => {
                    _.go(-1)
                },
                a = g("00:00"),
                m = g(0),
                p = g(null),
                B = z(() => [11, 12].includes(r.value.state));
            je(() => r.value, N => {
                c(N)
            }, {
                immediate: !0
            });

            function c(N) {
                if (!B.value) return !1;
                const W = N.auditEndTime.replace(/-/g, "/"),
                    H = N.serviceTime.replace(/-/g, "/");
                m.value = new Date(H).getTime() - new Date(W).getTime(), clearInterval(p.value), A()
            }
            const D = N => {
                    const W = Math.floor(N / 36e5),
                        H = Math.floor((N - W * 36e5) / 6e4),
                        ee = Math.floor((N - W * 36e5 - H * 6e4) / 1e3);
                    return console.log("hours", W), `${W?W.toString().padStart(2,"0")+":":""}${H.toString().padStart(2,"0")}:${ee.toString().padStart(2,"0")}`
                },
                y = g(5);

            function A() {
                p.value = setInterval(() => {
                    y.value--, m.value += 1e3, a.value = D(m.value), y.value == 0 && (T(r.value.orderNo), y.value = 5)
                }, 1e3)
            }
            const T = async N => {
                const W = await X(xt({
                    orderNo: N
                }));
                W && (W.data.state == 2 && clearInterval(p.value), r.value = W.data)
            };
            async function S() {
                await X(Ea({
                    orderNo: r.value.orderNo
                })) && T(r.value.orderNo)
            }

            function q() {
                _.push({
                    name: "Withdraw-c2cCancelWithdrawal",
                    query: {
                        orderAmount: r.value.orderAmount,
                        sellerAccountNo: r.value.sellerAccountNo,
                        createTime: r.value.createTime,
                        orderNo: r.value.orderNo
                    }
                })
            }
            return wt(() => {
                clearInterval(p.value)
            }), (N, W) => {
                var ee;
                const H = R("NavBar");
                return i(), u("div", wu, [e("div", fu, [v(H, {
                    title: h.value.title,
                    "left-arrow": "",
                    onClickLeft: w,
                    backgroundColor: "transparent"
                }, null, 8, ["title"]), $(" 进度条 "), v(ta, {
                    state: (ee = k(r)) == null ? void 0 : ee.state
                }, null, 8, ["state"]), e("div", yu, [B.value ? (i(), u("div", gu, [e("p", null, t(h.value.title), 1), e("div", null, [e("span", null, t(a.value), 1)])])) : $("v-if", !0), B.value ? $("v-if", !0) : (i(), u("div", $u, t(N.$t("c2cState2")), 1))]), e("div", ku, [e("div", bu, t(h.value.tip2), 1), e("div", Cu, [L(t(h.value.tip3), 1), B.value ? (i(), u("span", Tu, t(k(r).matchTimeMinutes || 5) + t(N.$t("minute")), 1)) : $("v-if", !0)])]), B.value ? $("v-if", !0) : (i(), u("div", Nu, [e("div", {
                    class: "CancelW",
                    onClick: q
                }, t(N.$t("concelOrder")), 1), e("div", {
                    class: "uAmount",
                    onClick: S
                }, t(N.$t("continueM")), 1)]))]), e("div", {
                    class: oe(["order", ["bgc" + h.value.background]])
                }, [e("div", Su, [e("span", null, t(N.$t("withdrawalA")), 1), e("span", Iu, t(k(re)(k(r).orderAmount)), 1)]), e("div", Au, [e("span", null, "UPI " + t(N.$t("account")), 1), e("span", Wu, t(k(r).sellerAccountNo), 1)]), e("div", {
                    class: "order-id",
                    onClick: W[0] || (W[0] = P => k(Ke)(k(r).orderNo))
                }, [e("span", null, t(k(Ht)(k(r).createTime, "yyyy-MM-dd")), 1), L(t(k(r).orderNo), 1)]), Bu, e("div", Uu, t(N.$t("c2cWTip4")), 1)], 2)])
            }
        }
    });
const Pu = ae(Du, [
        ["__scopeId", "data-v-ced8750d"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/components/Wallet/Withdraw/c2cDetailOther.vue"]
    ]),
    $t = f => (Ie("data-v-0f202033"), f = f(), Ae(), f),
    Ru = {
        key: 0,
        class: "c2cDetail__C"
    },
    Ou = {
        class: "title"
    },
    Mu = {
        key: 0
    },
    Vu = {
        class: "tip1"
    },
    Lu = {
        key: 0,
        class: "tip2"
    },
    ju = {
        key: 1
    },
    qu = {
        key: 0,
        class: "accountArry"
    },
    Fu = {
        class: "con"
    },
    zu = {
        class: "order"
    },
    Eu = {
        class: "order-h"
    },
    xu = {
        class: "order-q y"
    },
    Hu = {
        key: 0,
        class: "order-q y"
    },
    Ku = {
        key: 1,
        class: "order-q orange"
    },
    Zu = {
        class: "order-t"
    },
    Gu = {
        key: 2,
        class: "order-t"
    },
    Qu = $t(() => e("div", {
        class: "line"
    }, null, -1)),
    Yu = $t(() => e("span", null, "UTR", -1)),
    Xu = {
        key: 4,
        class: "order-tl"
    },
    Ju = {
        key: 0,
        class: "upi"
    },
    ep = {
        class: "upi-h"
    },
    tp = $t(() => e("span", null, "UPI", -1)),
    ap = {
        key: 1,
        class: "upi img"
    },
    np = {
        class: "upi-h"
    },
    op = {
        class: "imgBox"
    },
    sp = ["onClick"],
    lp = {
        key: 2,
        class: "img"
    },
    ip = {
        class: "imgBox"
    },
    rp = ["onClick"],
    dp = {
        key: 3,
        class: "img video"
    },
    cp = {
        class: "v",
        controls: ""
    },
    up = ["src"],
    pp = ["src"],
    vp = ["src"],
    _p = te({
        __name: "index",
        setup(f) {
            var V;
            const {
                t: n
            } = me(), s = ve(), _ = We(), l = Re(), r = {
                0: {
                    title: n("c2cState0"),
                    tip1: n("c2cTip1"),
                    tip2: n("tipPlaWaitPaciently"),
                    icon: "0",
                    background: 0
                },
                1: {
                    title: n("c2cState1"),
                    tip1: n("c2cTip2"),
                    tip2: n("c2cTip3"),
                    icon: "0",
                    background: 1
                },
                2: {
                    title: n("c2cState8"),
                    tip1: n("c2cTip4"),
                    tip2: n("tipPlaWaitPaciently"),
                    icon: "6",
                    background: 8
                },
                3: {
                    title: n("c2cState3"),
                    tip1: n("c2cTip5"),
                    tip2: n("c2cTip6"),
                    icon: "1",
                    background: 3
                },
                4: {
                    title: n("completed"),
                    tip1: n("c2cTip7"),
                    tip2: n("c2cTip8"),
                    icon: "2",
                    background: 4
                },
                5: {
                    title: n("c2cTip9"),
                    tip1: n("c2cTip10"),
                    tip2: n("c2cTip11"),
                    icon: "3",
                    background: 5
                },
                6: {
                    title: n("cancelled"),
                    tip1: "*****",
                    tip2: "",
                    icon: "4",
                    background: 6
                },
                7: {
                    title: n("c2cTip12"),
                    tip1: n("c2cTip1"),
                    tip2: "",
                    icon: "5",
                    background: 7
                },
                8: {
                    title: n("withdrawState1"),
                    tip1: n("c2cTip4"),
                    tip2: n("tipPlaWaitPaciently"),
                    icon: "6",
                    background: 8
                },
                9: {
                    title: n("rechargeState1"),
                    tip1: n("c2cTip13"),
                    tip2: n("c2cTip14"),
                    icon: "7",
                    background: 9
                },
                10: {
                    title: n("c2cState10"),
                    tip1: n("c2cTip21"),
                    tip2: n("c2cTip22"),
                    icon: "8",
                    background: 10
                },
                11: {
                    title: n("c2cState11"),
                    tip1: n("c2cWTip1"),
                    tip2: n("c2cWTip2"),
                    tip3: n("c2cWTip3"),
                    icon: "8",
                    background: 11
                },
                12: {
                    title: n("c2cState11"),
                    tip1: n("c2cTip21"),
                    tip2: n("c2cTip22"),
                    icon: "8",
                    background: 10
                },
                13: {
                    title: n("c2cState13"),
                    tip1: n("c2cTip24"),
                    icon: "0",
                    background: 11
                },
                14: {
                    title: n("c2cState14"),
                    tip1: n("c2cTip46"),
                    tip2: n("c2cTip33"),
                    icon: "14",
                    background: 11
                }
            }, d = g(0), o = g("00:00"), h = g(null), w = g(null), a = g({
                id: 0,
                orderNo: "",
                type: 0,
                withdrawName: "",
                createTime: "",
                orderAmount: 0,
                realAmount: 0,
                discountAmount: 0,
                serviceAmount: 0,
                state: Number(((V = _.query) == null ? void 0 : V.state) || 0),
                cancelReasonId: 0,
                reasonText: "",
                remark: "",
                transactionNo: "",
                sellerAccountNo: "",
                rechargeFinishTime: ""
            }), m = g(""), p = z(() => r[a.value.state]), B = z(() => a.value.state == 10), c = z(() => [9].includes(a.value.state)), D = z(() => [1, 9, 3].includes(a.value.state)), y = z(() => [2, 11, 12].includes(a.value.state)), A = z(() => [5, 6, 7, 14].includes(a.value.state));
            je(() => a.value.state, U => {
                N()
            }, {
                deep: !0
            });
            const T = () => {
                s.back()
            };

            function S(U, j) {
                if (!U) return;
                let x;
                return j ? x = JSON.parse(U).filter(ue => ue.fileType == j) : x = JSON.parse(U), x.length == 0 ? !1 : x.map(ue => (ue.fileUrl = l.ossUrl + "/" + ue.fileUrl, ue))
            }
            const q = async U => {
                const j = await X(xt({
                    orderNo: U
                }));
                j && (a.value = j.data)
            };

            function N() {
                var U;
                if ([1, 13].includes(a.value.state)) {
                    const j = (U = a.value) == null ? void 0 : U.serviceTime.replace(/-/g, "/");
                    if (a.value.state == 1) {
                        const x = a.value.confrimEndTime.replace(/-/g, "/");
                        d.value = new Date(x).getTime() - new Date(j).getTime()
                    } else if (a.value.state == 13) {
                        const x = a.value.matchOutTime.replace(/-/g, "/");
                        d.value = new Date(x).getTime() - new Date(j).getTime()
                    }
                    clearInterval(h.value), se()
                } else clearInterval(h.value);
                (a.value.state === 7 || a.value.state === 6) && (r[a.value.state].tip1 = a.value.reasonText || "", r[a.value.state].tip2 = a.value.remark || ""), a.value.state === 0 ? (clearInterval(w.value), b()) : clearInterval(w.value), a.value.state === 3 && Z()
            }
            const W = async U => {
                    await X(xa({
                        orderNo: U
                    })), q(U)
                },
                H = async U => {
                    await X(Ha({
                        orderNo: U
                    })), q(U)
                },
                ee = U => {
                    const j = Math.floor(U / 36e5),
                        x = Math.floor((U - j * 36e5) / 6e4),
                        ue = Math.floor((U - j * 36e5 - x * 6e4) / 1e3);
                    return `${j?j.toString().padStart(2,"0")+":":""}${x.toString().padStart(2,"0")}:${ue.toString().padStart(2,"0")}`
                },
                P = g(5);

            function se() {
                h.value = setInterval(() => {
                    P.value--, d.value > 0 ? (d.value -= 1e3, o.value = ee(d.value)) : o.value = "00:00", P.value == 0 && (q(m.value), P.value = 5)
                }, 1e3)
            }

            function b() {
                w.value = setInterval(() => {
                    q(m.value)
                }, 5e3)
            }
            const F = () => {
                    Tawk_API.toggle(), window.Tawk_API.setAttributes({
                        order: m.value,
                        store: "withdraw"
                    }, function(U) {})
                },
                Z = () => {
                    let U = "https://embed.tawk.to/6452138631ebfa0fe7fbb175/1hb0ug9qm";
                    if (!document.getElementById("tawk-chatjs")) {
                        var j = document.createElement("script"),
                            x = document.getElementsByTagName("script")[0];
                        j.async = !0, j.src = U, j.charset = "UTF-8", j.setAttribute("crossorigin", "*"), j.id = "tawk-chatjs", x.parentNode.insertBefore(j, x)
                    }
                };

            function M() {
                s.push({
                    name: "Withdraw-c2cWrongAmount",
                    query: {
                        orderNo: m.value
                    }
                })
            }

            function J(U) {
                ba({
                    images: [U],
                    closeable: !0
                })
            }
            return _e(() => {
                var U, j;
                m.value = localStorage.getItem("c2cOrderNo") || ((j = (U = _.query) == null ? void 0 : U.order) == null ? void 0 : j.toString()) || "", q(m.value)
            }), ka(() => {}), wt(() => {
                clearInterval(h.value), clearInterval(w.value)
            }), (U, j) => {
                var ue, I, Be, fe, pe, Y, ie, Ue, ke, De, ce, Me, Ve, et, Ne;
                const x = R("NavBar");
                return y.value ? (i(), u(Q, {
                    key: 1
                }, [a.value.orderNo != "" ? (i(), ye(Pu, {
                    key: 0,
                    orderNo: m.value,
                    "onUpdate:orderNo": j[7] || (j[7] = de => m.value = de),
                    OrderDetail: a.value,
                    "onUpdate:OrderDetail": j[8] || (j[8] = de => a.value = de)
                }, null, 8, ["orderNo", "OrderDetail"])) : $("v-if", !0)], 64)) : (i(), u("div", Ru, [e("div", {
                    class: oe(["header", ["bgc" + p.value.background]])
                }, [v(x, {
                    title: "",
                    "left-arrow": "",
                    onClickLeft: T,
                    backgroundColor: "transparent"
                }), e("div", {
                    class: oe(["head", ["hicon" + p.value.icon]])
                }, [e("div", Ou, [L(t(p.value.title) + " ", 1), [1, 13].includes(a.value.state) ? (i(), u("span", Mu, t(o.value), 1)) : $("v-if", !0)]), e("div", Vu, t(p.value.tip1), 1), p.value.tip2 ? (i(), u("div", Lu, t(p.value.tip2), 1)) : $("v-if", !0), D.value ? (i(), u("div", ju, t(U.$t("c2cTip23")), 1)) : $("v-if", !0)], 2), D.value ? (i(), u("div", qu, [e("div", {
                    class: "account btn",
                    onClick: j[0] || (j[0] = de => W(a.value.orderNo))
                }, t(U.$t("confirmTheAccount")), 1), c.value ? (i(), u("div", {
                    key: 0,
                    class: "appeal btn",
                    onClick: j[1] || (j[1] = de => H(a.value.orderNo))
                }, t(U.$t("appeal")), 1)) : $("v-if", !0), a.value.state == 3 ? (i(), u("div", {
                    key: 1,
                    class: "appeal btn",
                    onClick: j[2] || (j[2] = de => F())
                }, t(U.$t("AppealsAdmin")), 1)) : $("v-if", !0), a.value.state == 1 ? (i(), u("div", {
                    key: 2,
                    class: "wrong btn",
                    onClick: j[3] || (j[3] = de => M())
                }, t(U.$t("c2cState14")), 1)) : $("v-if", !0)])) : $("v-if", !0)], 2), e("div", Fu, [$(" 进度条 "), v(ta, {
                    state: (ue = a.value) == null ? void 0 : ue.state,
                    isAppealCompleted: (I = a.value) == null ? void 0 : I.isAppealCompleted
                }, null, 8, ["state", "isAppealCompleted"]), e("div", zu, [e("div", Eu, "New UPI " + t(U.$t("withdraw")), 1), e("div", xu, [e("span", null, t(U.$t("orderAmount")), 1), L(t(k(re)(a.value.orderAmount)), 1)]), [4, 14].includes(a.value.state) ? (i(), u("div", Hu, [e("span", null, t(U.$t("actualAmount")), 1), L(t(k(re)(a.value.realAmount)), 1)])) : $("v-if", !0), A.value ? $("v-if", !0) : (i(), u("div", Ku, [e("span", null, t(U.$t("award")), 1), L(t(k(re)(a.value.discountAmount)), 1)])), e("div", Zu, [e("span", null, t(U.$t("orderTime")), 1), L(t(a.value.createTime), 1)]), a.value.state == 14 ? (i(), u("div", Gu, [e("span", null, t(U.$t("c2cTip47")), 1), L(t(a.value.lastUpdateTime), 1)])) : $("v-if", !0), Qu, B.value ? $("v-if", !0) : (i(), u("div", {
                    key: 3,
                    class: "order-id",
                    onClick: j[4] || (j[4] = de => k(Ke)(a.value.transactionNo))
                }, [Yu, L(t(a.value.transactionNo), 1)])), e("div", {
                    class: "order-id",
                    onClick: j[5] || (j[5] = de => k(Ke)(a.value.orderNo))
                }, [e("span", null, t(U.$t("orderNo")), 1), L(t(a.value.orderNo), 1)]), B.value ? $("v-if", !0) : (i(), u("div", Xu, [e("span", null, t(U.$t("PaymentTime")), 1), L(t(a.value.rechargeFinishTime), 1)]))]), B.value ? $("v-if", !0) : (i(), u("div", Ju, [e("div", ep, t(U.$t("information")), 1), e("div", {
                    class: "upi-id",
                    onClick: j[6] || (j[6] = de => k(Ke)(a.value.sellerAccountNo))
                }, [tp, L(t(a.value.sellerAccountNo), 1)])])), [5, 1, 9, 3, 4, 6].includes(a.value.state) && ((Be = a.value) != null && Be.rechargeOssUrls) ? (i(), u("div", ap, [e("div", np, t(U.$t("c2cTip50")), 1), e("div", op, [(i(!0), u(Q, null, $e(S((fe = a.value) == null ? void 0 : fe.rechargeOssUrls), (de, Ce) => (i(), u("div", {
                    class: "imgD",
                    key: Ce,
                    style: Bt(`background-image: url('${de==null?void 0:de.fileUrl}');`),
                    onClick: He => J(de == null ? void 0 : de.fileUrl)
                }, null, 12, sp))), 128))])])) : $("v-if", !0), ((pe = a.value) == null ? void 0 : pe.state) == 14 && ((Y = a.value) != null && Y.ossUrls) ? (i(), u("div", lp, [e("h1", null, t(U.$t("c2cTip48")), 1), e("div", ip, [(i(!0), u(Q, null, $e(S((ie = a.value) == null ? void 0 : ie.ossUrls, 1), (de, Ce) => (i(), u("div", {
                    class: "imgD",
                    key: Ce,
                    style: Bt(`background-image: url('${de==null?void 0:de.fileUrl}');`),
                    onClick: He => J(de == null ? void 0 : de.fileUrl)
                }, null, 12, rp))), 128))])])) : $("v-if", !0), ((Ue = a.value) == null ? void 0 : Ue.state) == 14 && S((ke = a.value) == null ? void 0 : ke.ossUrls, 2) ? (i(), u("div", dp, [e("h1", null, t(U.$t("c2cTip49")), 1), e("video", cp, [e("source", {
                    src: (ce = S((De = a.value) == null ? void 0 : De.ossUrls, 2)[0]) == null ? void 0 : ce.fileUrl,
                    type: "video/ogg"
                }, null, 8, up), e("source", {
                    src: (Ve = S((Me = a.value) == null ? void 0 : Me.ossUrls, 2)[0]) == null ? void 0 : Ve.fileUrl,
                    type: "video/mp4"
                }, null, 8, pp), e("source", {
                    src: (Ne = S((et = a.value) == null ? void 0 : et.ossUrls, 2)[0]) == null ? void 0 : Ne.fileUrl,
                    type: "video/webm"
                }, null, 8, vp)])])) : $("v-if", !0)])]))
            }
        }
    });
const mp = ae(_p, [
        ["__scopeId", "data-v-0f202033"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/wallet/Withdraw/C2cDetail/index.vue"]
    ]),
    N_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: mp
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    hp = {
        class: "upi_C"
    },
    wp = {
        class: "upi_C-list"
    },
    fp = {
        class: "header"
    },
    yp = {
        class: "header-title"
    },
    gp = {
        class: "upi-body"
    },
    $p = {
        class: "upi-body-name"
    },
    kp = {
        class: "upi-body-id"
    },
    bp = ["onClick"],
    Cp = {
        class: "upi_C-addbtn"
    },
    Tp = te({
        __name: "index",
        setup(f) {
            const n = Re(),
                s = ve(),
                _ = We(),
                l = g(!1),
                r = g({}),
                d = g([]),
                o = g(null),
                h = g(""),
                w = z(() => _.query.bankCode || ""),
                a = () => {
                    const A = d.value.find(T => T.bid == o.value) ? o.value : 0;
                    s.replace({
                        name: "Withdraw",
                        query: {
                            bid: A,
                            type: 27,
                            bankCode: w.value || ""
                        }
                    })
                },
                m = g(!1),
                p = async () => {
                    var A;
                    const y = await X(Ze({
                        withdrawid: 27
                    }));
                    if (y) {
                        const T = ((A = y.data) == null ? void 0 : A.withdrawalslist) || [];
                        d.value = T.filter(S => w.value ? S.bankCode === w.value : !0)
                    }
                },
                B = async () => {
                    if (!m.value) try {
                        m.value = !0, await X(Ft({
                            bid: r.value.bid,
                            smsCode: h.value,
                            categoryId: 27
                        })) && (p(), l.value = !1, s.replace({
                            name: "Withdraw",
                            query: {
                                bid: r.value.bid,
                                type: 27,
                                bankCode: w.value || ""
                            }
                        }))
                    } finally {
                        m.value = !1
                    }
                },
                c = y => {
                    if (!y.isKycOnline && n.getNeedFastKycValidIsOpen) return r.value = y, l.value = !0;
                    s.replace({
                        name: "Withdraw",
                        query: {
                            bid: y.bid,
                            type: 27,
                            bankCode: w.value || ""
                        }
                    })
                },
                D = async () => {
                    s.replace({
                        name: "Withdraw-AddFastUpi",
                        query: {
                            bankCode: w.value || "",
                            bid: o.value
                        }
                    })
                };
            return _e(() => {
                o.value = _.query.bid || 0, p()
            }), (y, A) => {
                const T = R("NavBar"),
                    S = R("svg-icon"),
                    q = R("van-dialog"),
                    N = Fe("throttle-click");
                return i(), u("div", hp, [v(T, {
                    title: `${k(Ye)(w.value)} ${y.$t("paymentMethod")}`,
                    "left-arrow": "",
                    onClickLeft: a
                }, null, 8, ["title"]), e("div", wp, [d.value.length ? (i(!0), u(Q, {
                    key: 0
                }, $e(d.value, (W, H) => (i(), u("div", {
                    key: H,
                    class: "upi_C-item"
                }, [e("div", fp, [e("div", yp, [v(S, {
                    name: W.bankCode
                }, null, 8, ["name"]), e("span", null, t(k(Ye)(W.bankCode)), 1)])]), e("div", gp, [e("div", $p, t(y.$t("accountName")) + ": " + t(W.upiName), 1), e("div", kp, "UPI ID: " + t(W.upiAccount), 1), e("div", {
                    class: "upi-select",
                    onClick: ee => c(W)
                }, [e("div", {
                    class: oe(["select-btn", {
                        isSelect: W.bid == o.value
                    }])
                }, null, 2), e("span", null, t(W.bid == o.value ? y.$t("currentPayment") : y.$t("currentChange")), 1)], 8, bp), $(`						<div class="upi-body-id">{{$t('phoneN')}}: {{ item.mobileNo }}</div>`)])]))), 128)) : (i(), ye(Je, {
                    key: 1
                }, {
                    text: G(() => [e("span", null, t(y.$t("noPaymentMethodsYet")), 1)]),
                    _: 1
                }))]), le((i(), u("div", Cp, [L(t(y.$t("upiAddPaymentMethod")), 1)])), [
                    [N, {
                        handler: D,
                        wait: 1e3
                    }]
                ]), v(q, {
                    show: l.value,
                    "onUpdate:show": A[2] || (A[2] = W => l.value = W),
                    showConfirmButton: !1,
                    width: "fit-content",
                    "lazy-render": ""
                }, {
                    default: G(() => [v(dt, {
                        bid: r.value.bid,
                        bank: r.value.bankCode,
                        upi: r.value.upiAccount,
                        mobile: r.value.mobileNo,
                        code: h.value,
                        "onUpdate:code": A[0] || (A[0] = W => h.value = W),
                        onConfirm: B,
                        onClose: A[1] || (A[1] = W => l.value = !1)
                    }, null, 8, ["bid", "bank", "upi", "mobile", "code"])]),
                    _: 1
                }, 8, ["show"])])
            }
        }
    });
const Np = ae(Tp, [
        ["__scopeId", "data-v-d6431640"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/wallet/Withdraw/FastUpi/index.vue"]
    ]),
    S_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Np
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Sp = {
        class: "bankCard__container"
    },
    Ip = {
        key: 0,
        class: "bankCard__container-content"
    },
    Ap = {
        class: "bankCard__container-content__card"
    },
    Wp = {
        class: "bankCard__container-content__card-top ar-1px-b"
    },
    Bp = ["src"],
    Up = {
        class: "bankCard__container-content__card-mid"
    },
    Dp = {
        class: "line"
    },
    Pp = {
        class: "line"
    },
    Rp = {
        class: "line"
    },
    Op = {
        key: 1,
        class: "bankCard__container-default"
    },
    Mp = te({
        __name: "index",
        setup(f) {
            const {
                setLoading: n
            } = Pe(), s = ve();
            We();
            const _ = Xe(),
                l = z(() => _.getWithdrawal);
            g(!1);
            const r = z(() => _.getWithdrawal.bid.toString()),
                d = g([]);

            function o() {
                s.replace({
                    name: "Withdraw",
                    query: {
                        bid: r.value
                    }
                })
            }
            const h = he({
                bid: _.getWithdrawal.bid,
                withdrawid: 5
            });

            function w(p) {
                s.replace({
                    name: "Withdraw",
                    query: {
                        bid: p.bid
                    }
                })
            }
            const a = he({
                withdrawid: 5
            });
            async function m() {
                n(!0);
                const p = await X(Ze(a));
                p && (d.value = p.data.withdrawalslist, p.data.withdrawalslist.length > 0 && _.getWithdrawal.bid == 0 || p.data.withdrawalslist.length == 1 ? l.value.bid = p.data.withdrawalslist[0].bid : p.data.withdrawalslist.length == 0 && (l.value.bid = 0), _.setWithdrawal({ ...l.value
                }), _.setWithdrawalslist(p.data.withdrawalslist)), n(!1)
            }
            return _e(async () => {
                s.currentRoute.value.query.type == "Add" ? await m() : d.value = _.getWithdrawalslist
            }), (p, B) => {
                const c = R("NavBar"),
                    D = R("van-radio"),
                    y = R("van-radio-group");
                return i(), u("div", Sp, [v(c, {
                    title: p.$t("paymentMethod"),
                    "left-arrow": "",
                    onClickLeft: o
                }, null, 8, ["title"]), d.value.length > 0 ? (i(), u("div", Ip, [(i(!0), u(Q, null, $e(d.value, (A, T) => (i(), u("div", {
                    class: "bankCard__container-content__item",
                    key: A.bid
                }, [v(y, {
                    modelValue: r.value,
                    "onUpdate:modelValue": B[0] || (B[0] = S => r.value = S)
                }, {
                    default: G(() => [e("div", Ap, [e("div", Wp, [e("div", null, [e("img", {
                        src: k(ge)("wallet/withdrawType", `${h.withdrawid}`)
                    }, null, 8, Bp), L(" " + t(p.$t("paymentMethodOfPix")), 1)]), e("div", null, [v(D, {
                        name: `${A.bid.toString()}`,
                        "icon-size": "22px",
                        onClick: S => w(A)
                    }, null, 8, ["name", "onClick"])])]), e("div", Up, [e("div", Dp, t(A.beneficiaryName), 1), e("div", Pp, t(A.accountNo), 1), e("div", Rp, t(A.bankName), 1)]), $(` <div class="delete" @click="onShowDeleteDialog(item)">
							<van-icon name="delete" color="rgba(238, 54, 37, 1)" size="20" />
							{{ $t('delete') }}
						</div> `)])]),
                    _: 2
                }, 1032, ["modelValue"])]))), 128))])) : (i(), u("div", Op, [v(Je, null, {
                    text: G(() => [e("span", null, t(p.$t("noPaymentMethodsYet")), 1)]),
                    _: 1
                })])), v(ct, {
                    type: 5
                }), $(` <Dialog
			v-model:show="delelteDialogShow"
			@confirm="onDelete"
			:show-cancel-btn="true"
			:title="$t('tipCanNotRetrivedAfterDeleted')"
			:confirmText="$t('confirmDelete')"
			:cancelText="$t('cancel')"
		>
			<template #header>
				<img v-lazy="getIconsPublic('common', 'warn')" />
			</template>
			<template #content>
				<img v-lazy="getIconsPublic('common', 'closeGrey')" class="dialog__content-bottom" @click="delelteDialogShow = false" />
			</template>
		</Dialog> `)])
            }
        }
    });
const Vp = ae(Mp, [
        ["__scopeId", "data-v-abf3326c"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/wallet/Withdraw/PIX/index.vue"]
    ]),
    I_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Vp
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Lp = f => (Ie("data-v-290c4222"), f = f(), Ae(), f),
    jp = {
        class: "type4_C"
    },
    qp = {
        class: "type4_C-list"
    },
    Fp = {
        class: "header-title"
    },
    zp = ["onClick"],
    Ep = {
        key: 0,
        xmlns: "http://www.w3.org/2000/svg",
        width: "60",
        height: "60",
        viewBox: "0 0 60 60",
        fill: "none"
    },
    xp = Lp(() => e("path", {
        "fill-rule": "evenodd",
        "clip-rule": "evenodd",
        d: "M60 30C60 46.5686 46.5686 60 30 60C13.4314 60 0 46.5686 0 30C0 13.4314 13.4314 0 30 0C46.5686 0 60 13.4314 60 30ZM14.4 34.2149L19.3014 29.0266C20.9353 30.363 24.2029 33.2714 27.4705 37.2807C27.5276 37.3507 27.7006 36.9707 28.0345 36.2374C29.4965 33.0269 34.0423 23.0442 45.4425 14.4053C45.5467 14.3263 45.5229 15.1444 45.4865 16.397C45.4534 17.5342 45.41 19.0295 45.4425 20.5367C45.5024 23.3195 45.9093 26.1966 45.9093 26.1966C45.9093 26.1966 39.374 27.8474 28.1707 46.0063C28.1442 46.0494 27.8296 45.6959 27.2806 45.0789C25.2645 42.8134 20.0868 36.9951 14.4 34.2149Z",
        fill: "var(--main-color)"
    }, null, -1)),
    Hp = [xp],
    Kp = {
        class: "type4-body"
    },
    Zp = {
        class: "type4-body-id"
    },
    Gp = {
        key: 1,
        class: "noData"
    },
    Qp = te({
        __name: "index",
        setup(f) {
            const n = ve(),
                s = We(),
                _ = n.currentRoute.value.query.Type4name,
                l = g([]),
                r = g(null),
                d = () => {
                    const m = l.value.find(p => {
                        p.bid == r.value
                    }) ? r.value : 0;
                    n.replace({
                        name: "Withdraw",
                        query: {
                            bid: m,
                            type: 22
                        }
                    })
                },
                o = a => {
                    n.replace({
                        name: "Withdraw",
                        query: {
                            bid: a,
                            type: 22
                        }
                    })
                },
                h = async () => {
                    n.replace({
                        name: "Withdraw-AddRsnPay",
                        query: {
                            Type4name: _
                        }
                    })
                },
                w = async () => {
                    var m;
                    const a = await X(Ze({
                        withdrawid: 22
                    }));
                    a && (l.value = ((m = a.data) == null ? void 0 : m.withdrawalslist) || [])
                };
            return _e(() => {
                r.value = s.query.bid || 0, w()
            }), (a, m) => {
                const p = R("NavBar"),
                    B = Fe("throttle-click");
                return i(), u("div", jp, [v(p, {
                    title: k(_) + a.$t("paymentMethod"),
                    "left-arrow": "",
                    onClickLeft: d
                }, null, 8, ["title"]), e("div", qp, [l.value.length ? (i(!0), u(Q, {
                    key: 0
                }, $e(l.value, (c, D) => (i(), u("div", {
                    key: D,
                    class: "type4_C-item"
                }, [e("div", {
                    class: oe(["header", `${c.walletName}`])
                }, [e("div", Fp, t(c.bankName), 1), e("div", {
                    class: oe(["select-btn", {
                        isSelect: c.bid == r.value
                    }]),
                    onClick: y => o(c.bid)
                }, [c.bid == r.value ? (i(), u("svg", Ep, Hp)) : $("v-if", !0)], 10, zp)], 2), e("div", Kp, [e("div", Zp, t(c.mobileNo), 1)])]))), 128)) : le((i(), u("div", Gp, [L(t(a.$t("upiAddPaymentMethod")), 1)])), [
                    [B, {
                        handler: h,
                        wait: 1e3
                    }]
                ])])])
            }
        }
    });
const Yp = ae(Qp, [
        ["__scopeId", "data-v-290c4222"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/wallet/Withdraw/RsnPay/index.vue"]
    ]),
    A_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Yp
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Xp = f => (Ie("data-v-8da75fee"), f = f(), Ae(), f),
    Jp = {
        class: "type4_C"
    },
    ev = {
        class: "type4_C-list"
    },
    tv = {
        class: "header-title"
    },
    av = ["onClick"],
    nv = {
        key: 0,
        xmlns: "http://www.w3.org/2000/svg",
        width: "60",
        height: "60",
        viewBox: "0 0 60 60",
        fill: "none"
    },
    ov = Xp(() => e("path", {
        "fill-rule": "evenodd",
        "clip-rule": "evenodd",
        d: "M60 30C60 46.5686 46.5686 60 30 60C13.4314 60 0 46.5686 0 30C0 13.4314 13.4314 0 30 0C46.5686 0 60 13.4314 60 30ZM14.4 34.2149L19.3014 29.0266C20.9353 30.363 24.2029 33.2714 27.4705 37.2807C27.5276 37.3507 27.7006 36.9707 28.0345 36.2374C29.4965 33.0269 34.0423 23.0442 45.4425 14.4053C45.5467 14.3263 45.5229 15.1444 45.4865 16.397C45.4534 17.5342 45.41 19.0295 45.4425 20.5367C45.5024 23.3195 45.9093 26.1966 45.9093 26.1966C45.9093 26.1966 39.374 27.8474 28.1707 46.0063C28.1442 46.0494 27.8296 45.6959 27.2806 45.0789C25.2645 42.8134 20.0868 36.9951 14.4 34.2149Z",
        fill: "var(--main-color)"
    }, null, -1)),
    sv = [ov],
    lv = {
        class: "type4-body"
    },
    iv = {
        class: "type4-body-name"
    },
    rv = {
        class: "type4-body-id"
    },
    dv = {
        key: 1,
        class: "noData"
    },
    cv = {
        class: "type4_C-addbtn"
    },
    uv = te({
        __name: "index",
        setup(f) {
            const n = ve(),
                s = We(),
                _ = n.currentRoute.value.query.Type4name,
                l = Number(n.currentRoute.value.query.withdrawType),
                r = g([]),
                d = g(null),
                o = () => {
                    const p = r.value.find(B => {
                        B.bid == d.value
                    }) ? d.value : 0;
                    n.replace({
                        name: "Withdraw",
                        query: {
                            bid: p,
                            type: l
                        }
                    })
                },
                h = m => {
                    n.replace({
                        name: "Withdraw",
                        query: {
                            bid: m,
                            type: l
                        }
                    })
                },
                w = async () => {
                    n.replace({
                        name: "Withdraw-AddType4",
                        query: {
                            Type4name: _,
                            withdrawType: l
                        }
                    })
                },
                a = async () => {
                    var p;
                    const m = await X(Ze({
                        withdrawid: l
                    }));
                    m && (r.value = ((p = m.data) == null ? void 0 : p.withdrawalslist) || [])
                };
            return _e(() => {
                d.value = s.query.bid || 0, a()
            }), (m, p) => {
                const B = R("NavBar"),
                    c = Fe("throttle-click");
                return i(), u("div", Jp, [v(B, {
                    title: k(_) + m.$t("paymentMethod"),
                    "left-arrow": "",
                    onClickLeft: o
                }, null, 8, ["title"]), e("div", ev, [r.value.length ? (i(!0), u(Q, {
                    key: 0
                }, $e(r.value, (D, y) => (i(), u("div", {
                    key: y,
                    class: "type4_C-item"
                }, [e("div", {
                    class: oe(["header", `${D.walletName}`])
                }, [e("div", tv, t(D.walletName), 1), e("div", {
                    class: oe(["select-btn", {
                        isSelect: D.bid == d.value
                    }]),
                    onClick: A => h(D.bid)
                }, [D.bid == d.value ? (i(), u("svg", nv, sv)) : $("v-if", !0)], 10, av)], 2), e("div", lv, [e("div", iv, t(D.beneficiaryName), 1), e("div", rv, t(D.mobileNO), 1)])]))), 128)) : le((i(), u("div", dv, [L(t(m.$t("upiAddPaymentMethod")), 1)])), [
                    [c, {
                        handler: w,
                        wait: 1e3
                    }]
                ])]), le((i(), u("div", cv, [L(t(m.$t("upiAddPaymentMethod")), 1)])), [
                    [c, {
                        handler: w,
                        wait: 1e3
                    }]
                ])])
            }
        }
    });
const pv = ae(uv, [
        ["__scopeId", "data-v-8da75fee"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/wallet/Withdraw/Type4/index.vue"]
    ]),
    W_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: pv
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    vv = {
        class: "USDT__container"
    },
    _v = {
        key: 0,
        class: "USDT__container-content"
    },
    mv = {
        class: "USDT__container-content__card"
    },
    hv = {
        class: "USDT__container-content__card-top"
    },
    wv = {
        class: "USDT__container-content__card-mid ar-1px-b"
    },
    fv = {
        key: 1,
        class: "USDT__container-default"
    },
    yv = te({
        __name: "index",
        setup(f) {
            const {
                setLoading: n
            } = Pe(), {
                getUserInfo: s
            } = ft(), _ = qt();
            s({
                signature: _.token
            });
            const l = ve(),
                r = Xe(),
                d = r.getWithdrawal;
            g(!1);
            const o = z(() => r.getWithdrawal.bid.toString()),
                h = g([]);
            he({
                bid: r.getWithdrawal.bid,
                withdrawid: r.getWithdrawal.type
            });

            function w(B) {
                l.replace({
                    name: "Withdraw",
                    query: {
                        bid: B.bid
                    }
                })
            }
            const a = he({
                withdrawid: r.getWithdrawal.type
            });
            async function m() {
                n(!0);
                const B = await X(Ze(a));
                B && (h.value = B.data.withdrawalslist, B.data.withdrawalslist.length > 0 && r.getWithdrawal.bid == 0 || B.data.withdrawalslist.length == 1 ? d.bid = B.data.withdrawalslist[0].bid : B.data.withdrawalslist.length == 0 && (d.bid = 0), r.setWithdrawal({ ...d
                }), r.setWithdrawalslist(B.data.withdrawalslist)), n(!1)
            }
            _e(async () => {
                console.log("11", d), console.log("type", l.currentRoute.value.query), l.currentRoute.value.query.type == "Add" ? await m() : h.value = r.getWithdrawalslist
            });

            function p() {
                l.replace({
                    name: "Withdraw",
                    query: {
                        bid: o.value
                    }
                })
            }
            return (B, c) => {
                const D = R("NavBar"),
                    y = R("svg-icon"),
                    A = R("van-radio"),
                    T = R("van-radio-group");
                return i(), u("div", vv, [v(D, {
                    title: B.$t("usdtAddr"),
                    "left-arrow": "",
                    onClickLeft: p
                }, null, 8, ["title"]), h.value.length > 0 ? (i(), u("div", _v, [(i(!0), u(Q, null, $e(h.value, S => (i(), u("div", {
                    class: "USDT__container-content__item",
                    key: S.bid
                }, [v(T, {
                    modelValue: o.value,
                    "onUpdate:modelValue": c[0] || (c[0] = q => o.value = q)
                }, {
                    default: G(() => [e("div", mv, [e("div", hv, [v(y, {
                        name: "bankHeader"
                    }), v(y, {
                        name: "usdtLogo3"
                    })]), e("div", wv, [e("span", null, t(S.accountNo), 1), e("span", null, t(S.usdtRemarkName), 1)]), e("div", null, [$("这是假的"), v(A, {
                        name: `${S.bid.toString()}`,
                        "icon-size": "18px",
                        onClick: q => w(S)
                    }, {
                        default: G(() => [L(t(B.$t("select")), 1)]),
                        _: 2
                    }, 1032, ["name", "onClick"]), $(` <div @click="onShowDeleteDialog(item)">
								<img :src="getIcons('wallet/withdraw', 'delete')" />{{ $t('delete') }}
							</div> `)])])]),
                    _: 2
                }, 1032, ["modelValue"])]))), 128))])) : (i(), u("div", fv, [v(Je, null, {
                    text: G(() => [e("span", null, t(B.$t("noPaymentMethodsYet")), 1)]),
                    _: 1
                })])), v(ct, {
                    type: 3
                }), $(` <Dialog
			v-model:show="delelteDialogShow"
			@confirm="onDelete"
			:show-cancel-btn="true"
			:title="$t('tipCanNotRetrivedAfterDeleted')"
			:confirmText="$t('confirmDelete')"
			:cancelText="$t('cancel')"
		>
			<template #content>
				<img v-lazy="getIcons('main', 'close')" class="dialog__content-bottom" @click="delelteDialogShow = false" />
			</template>
		</Dialog> `)])
            }
        }
    });
const gv = ae(yv, [
        ["__scopeId", "data-v-1cef303f"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/wallet/Withdraw/USDT/index.vue"]
    ]),
    B_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: gv
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    $v = {
        class: "upi_C"
    },
    kv = {
        class: "upi_C-list"
    },
    bv = {
        class: "header"
    },
    Cv = {
        class: "header-title"
    },
    Tv = {
        class: "upi-body"
    },
    Nv = {
        class: "upi-body-name"
    },
    Sv = {
        class: "upi-body-id"
    },
    Iv = ["onClick"],
    Av = {
        class: "upi_C-addbtn"
    },
    Wv = te({
        __name: "index",
        setup(f) {
            const n = ve(),
                s = We(),
                _ = g([]),
                l = g(null),
                r = () => {
                    const a = _.value.find(m => m.bid == l.value) ? l.value : 0;
                    n.replace({
                        name: "Withdraw",
                        query: {
                            bid: a,
                            type: 2
                        }
                    })
                };
            g(!1);
            const d = async () => {
                    var a;
                    const w = await X(Ze({
                        withdrawid: 2
                    }));
                    if (w) {
                        const m = ((a = w.data) == null ? void 0 : a.withdrawalslist) || [];
                        _.value = m
                    }
                },
                o = w => {
                    n.replace({
                        name: "Withdraw",
                        query: {
                            bid: w.bid,
                            type: 2
                        }
                    })
                },
                h = async () => {
                    n.replace({
                        name: "Withdraw-AddUpi",
                        query: {
                            bid: l.value
                        }
                    })
                };
            return _e(() => {
                l.value = s.query.bid || 0, d()
            }), (w, a) => {
                const m = R("NavBar"),
                    p = R("svg-icon"),
                    B = Fe("throttle-click");
                return i(), u("div", $v, [v(m, {
                    title: w.$t("paymentMethod"),
                    "left-arrow": "",
                    onClickLeft: r
                }, null, 8, ["title"]), e("div", kv, [_.value.length ? (i(!0), u(Q, {
                    key: 0
                }, $e(_.value, (c, D) => (i(), u("div", {
                    key: D,
                    class: "upi_C-item"
                }, [e("div", bv, [e("div", Cv, [v(p, {
                    name: c.bankCode
                }, null, 8, ["name"]), e("span", null, t(k(Ye)(c.bankCode)), 1)])]), e("div", Tv, [e("div", Nv, t(w.$t("accountName")) + ": " + t(c.upiName), 1), e("div", Sv, "UPI ID: " + t(c.upiAccount), 1), e("div", {
                    class: "upi-select",
                    onClick: y => o(c)
                }, [e("div", {
                    class: oe(["select-btn", {
                        isSelect: c.bid == l.value
                    }])
                }, null, 2), e("span", null, t(c.bid == l.value ? w.$t("currentPayment") : w.$t("currentChange")), 1)], 8, Iv)])]))), 128)) : (i(), ye(Je, {
                    key: 1
                }, {
                    text: G(() => [e("span", null, t(w.$t("noPaymentMethodsYet")), 1)]),
                    _: 1
                }))]), le((i(), u("div", Av, [L(t(w.$t("upiAddPaymentMethod")), 1)])), [
                    [B, {
                        handler: h,
                        wait: 1e3
                    }]
                ])])
            }
        }
    });
const Bv = ae(Wv, [
        ["__scopeId", "data-v-68a41569"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/wallet/Withdraw/Upi/index.vue"]
    ]),
    U_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Bv
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Uv = {
        class: "cancelW"
    },
    Dv = {
        class: "orderInfo"
    },
    Pv = {
        class: "b"
    },
    Rv = {
        class: "reason"
    },
    Ov = {
        class: "fail"
    },
    Mv = {
        class: "van-dialog__content-title"
    },
    Vv = {
        class: "van-dialog__content-note"
    },
    Lv = te({
        __name: "index",
        setup(f) {
            const {
                t: n
            } = me(), s = ve(), _ = We(), l = g(), r = g("0"), d = g(!1), o = g(""), h = z(() => {
                var A;
                return r.value == "0" ? o.value : (A = l.value.find(T => T.id == r.value)) == null ? void 0 : A.reasonText
            }), w = () => {
                s.go(-1)
            }, a = g(""), m = g(""), p = g(""), B = g("");
            async function c() {
                const A = await X(Ka({
                    type: 1
                }));
                A && (l.value = A.data)
            }
            async function D() {
                await X(Za({
                    orderNo: B.value,
                    cancelReason: h.value,
                    reamrk: ""
                })) && (d.value = !1, w())
            }
            async function y() {
                if (r.value == "0" && o.value.trim().length == 0) {
                    E(n("enterOtherReason"));
                    return
                }
                d.value = !0
            }
            return _e(() => {
                var A, T, S, q, N, W, H, ee;
                a.value = ((T = (A = _.query) == null ? void 0 : A.orderAmount) == null ? void 0 : T.toString()) || "", m.value = ((q = (S = _.query) == null ? void 0 : S.sellerAccountNo) == null ? void 0 : q.toString()) || "", p.value = ((W = (N = _.query) == null ? void 0 : N.createTime) == null ? void 0 : W.toString()) || "", B.value = ((ee = (H = _.query) == null ? void 0 : H.orderNo) == null ? void 0 : ee.toString()) || "", c()
            }), (A, T) => {
                const S = R("NavBar"),
                    q = R("van-radio"),
                    N = R("van-radio-group"),
                    W = R("van-field"),
                    H = R("van-dialog"),
                    ee = Fe("lazy");
                return i(), u("div", Uv, [v(S, {
                    title: "取消订单",
                    "left-arrow": "",
                    onClickLeft: w,
                    backgroundColor: "transparent"
                }), e("div", Dv, [e("div", null, [e("span", null, t(A.$t("withdrawalA")), 1), e("span", Pv, t(k(re)(a.value)), 1)]), e("div", null, [e("span", null, "UPI " + t(A.$t("account")), 1), e("span", null, t(m.value), 1)]), e("div", null, [e("span", null, t(k(Ht)(p.value, "yyyy-MM-dd")), 1), e("span", {
                    class: "copy",
                    onClick: T[0] || (T[0] = P => k(Ke)(B.value))
                }, t(B.value), 1)])]), e("div", Rv, [e("h2", null, t(A.$t("cancelReason")), 1), v(N, {
                    modelValue: r.value,
                    "onUpdate:modelValue": T[1] || (T[1] = P => r.value = P),
                    shape: "dot",
                    "checked-color": "#ee0a24"
                }, {
                    default: G(() => [(i(!0), u(Q, null, $e(l.value, (P, se) => (i(), ye(q, {
                        key: se,
                        name: P.id.toString()
                    }, {
                        default: G(() => [L(t(P.reasonText), 1)]),
                        _: 2
                    }, 1032, ["name"]))), 128)), v(q, {
                        name: "0"
                    }, {
                        default: G(() => [L(t(A.$t("other")), 1)]),
                        _: 1
                    })]),
                    _: 1
                }, 8, ["modelValue"]), v(W, {
                    class: "textarea",
                    disabled: r.value != "0",
                    modelValue: o.value,
                    "onUpdate:modelValue": T[2] || (T[2] = P => o.value = P),
                    rows: "3",
                    autosize: "",
                    type: "textarea",
                    maxlength: "150",
                    placeholder: A.$t("enterOtherReason")
                }, null, 8, ["disabled", "modelValue", "placeholder"])]), e("div", {
                    class: "cancel",
                    onClick: y
                }, t(A.$t("confirmCancel")), 1), v(H, {
                    show: d.value,
                    "onUpdate:show": T[4] || (T[4] = P => d.value = P),
                    "show-confirm-button": !1,
                    "z-index": "100",
                    closeOnClickOverlay: !0
                }, {
                    default: G(() => [le(e("img", Ov, null, 512), [
                        [ee, k(ge)("wallet/recharge", "tip")]
                    ]), e("div", Mv, t(A.$t("cancelW")), 1), e("div", Vv, [e("span", null, t(A.$t("c2cWTip11")), 1)]), e("div", {
                        class: "van-dialog__content-btn",
                        onClick: D
                    }, t(A.$t("confirmCancel")), 1), le(e("img", {
                        class: "close",
                        onClick: T[3] || (T[3] = P => d.value = !1)
                    }, null, 512), [
                        [ee, k(it)("main", "close")]
                    ])]),
                    _: 1
                }, 8, ["show"])])
            }
        }
    });
const jv = ae(Lv, [
        ["__scopeId", "data-v-522a488b"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/wallet/Withdraw/c2cCancelWithdrawal/index.vue"]
    ]),
    D_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: jv
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    qv = {
        class: "wrongA"
    },
    Fv = {
        class: "head"
    },
    zv = {
        class: "content"
    },
    Ev = {
        class: "amount"
    },
    xv = {
        class: "input"
    },
    Hv = {
        class: "place-div"
    },
    Kv = {
        class: "img"
    },
    Zv = {
        class: "uploadImg"
    },
    Gv = {
        class: "tip"
    },
    Qv = {
        class: "img video"
    },
    Yv = {
        class: "uploadImg"
    },
    Xv = {
        key: 0,
        class: "v",
        controls: ""
    },
    Jv = ["src"],
    e_ = ["src"],
    t_ = ["src"],
    a_ = {
        key: 1,
        class: "videoBox loading"
    },
    n_ = te({
        __name: "index",
        setup(f) {
            var A;
            const n = ve(),
                {
                    t: s
                } = me(),
                _ = z(() => Re().getDollarSign),
                l = g([]),
                r = g([]),
                d = g([]),
                o = g(),
                h = g(),
                w = g(!1),
                a = g({
                    orderNo: (A = n.currentRoute.value.query) == null ? void 0 : A.orderNo,
                    realAmount: 0,
                    ossUrls: [{}]
                }),
                m = z(() => {
                    var T;
                    return !(((T = a.value.orderNo) == null ? void 0 : T.toString().trim().length) == 0 || +(a.value.realAmount <= 0) || d.value.length == 0 || w.value)
                }),
                p = async T => {
                    console.log("file", T);
                    const S = new FormData;
                    (T == null ? void 0 : T.length) > 0 ? T.forEach(N => {
                        S.append("files", N.file)
                    }) : S.append("files", T.file);
                    const q = await X(Ga(S));
                    q.data.forEach(N => {
                        d.value.push(N.src)
                    }), console.log(11, d.value, q.data)
                },
                B = (T, S) => (d.value.filter((q, N) => {
                    S.index == N && d.value.splice(N, 1)
                }), console.log(11, d.value), !0),
                c = async T => {
                    w.value = !0;
                    const S = new FormData;
                    S.append("files", T.file);
                    const q = await X(Qa(S));
                    q && (o.value = q.data[0].ossHttp + "/" + q.data[0].src, h.value = q.data[0].src), w.value = !1
                };
            async function D() {
                if (!m.value) return;
                if (w.value) return E({
                    message: s("c2cTip45"),
                    wordBreak: "break-word"
                });
                a.value.ossUrls.length = 0, d.value.forEach(q => {
                    a.value.ossUrls.push({
                        fileType: 1,
                        fileUrl: q
                    })
                }), h.value && a.value.ossUrls.push({
                    fileType: 2,
                    fileUrl: h.value
                }), console.log(22, a.value);
                const [T, S] = await Ya(Xa(a.value));
                console.log(T, S), S.code == 0 ? y(s("submitSuccess")) : S.msgCode == "281" && S.code == 1 ? y(S.msg) : lt(S)
            }

            function y(T) {
                E({
                    message: T,
                    wordBreak: "break-word"
                }), setTimeout(() => {
                    n.replace({
                        name: "Withdraw-C2cDetail",
                        query: {
                            order: a.value.orderNo
                        }
                    })
                }, 2e3)
            }
            return (T, S) => {
                const q = R("NavBar"),
                    N = R("van-field"),
                    W = R("van-uploader"),
                    H = R("van-icon");
                return i(), u("div", qv, [e("div", Fv, [v(q, {
                    title: "",
                    "left-arrow": "",
                    onClickLeft: S[0] || (S[0] = () => k(n).back()),
                    backgroundColor: "transparent"
                }), e("h1", null, t(T.$t("c2cState14")), 1), e("div", null, t(T.$t("c2cTip35")), 1), e("div", null, t(T.$t("c2cTip36")), 1)]), e("div", zv, [e("div", Ev, [e("h1", null, t(T.$t("c2cTip37")), 1), e("p", null, t(T.$t("c2cTip38")), 1), e("div", xv, [e("div", Hv, t(_.value), 1), v(N, {
                    modelValue: a.value.realAmount,
                    "onUpdate:modelValue": S[1] || (S[1] = ee => a.value.realAmount = ee),
                    modelModifiers: {
                        number: !0
                    },
                    center: "",
                    type: "digit",
                    placeholder: T.$t("enterAmount"),
                    class: "inp"
                }, null, 8, ["modelValue", "placeholder"])])]), e("div", Kv, [e("h1", null, t(T.$t("c2cTip39")) + " (" + t(l.value.length) + "/3) ", 1), v(W, {
                    modelValue: l.value,
                    "onUpdate:modelValue": S[2] || (S[2] = ee => l.value = ee),
                    multiple: "",
                    "max-count": 3,
                    "max-size": 5e3 * 1024,
                    onOversize: S[3] || (S[3] = () => k(vt)(T.$t("C2Cuploadtip2"))),
                    accept: "image/*",
                    "after-read": p,
                    "before-delete": B
                }, {
                    default: G(() => [e("div", Zv, t(T.$t("c2cTip40")), 1)]),
                    _: 1
                }, 8, ["modelValue"]), e("div", Gv, [v(H, {
                    name: "warning-o",
                    size: "18"
                }), L(t(T.$t("c2cTip41")), 1)])]), e("div", Qv, [e("h1", null, t(T.$t("c2cTip42")) + " (" + t(r.value.length) + "/1) ", 1), w.value ? $("v-if", !0) : (i(), ye(W, {
                    key: 0,
                    modelValue: r.value,
                    "onUpdate:modelValue": S[4] || (S[4] = ee => r.value = ee),
                    "max-count": 1,
                    "max-size": 5e4 * 1024,
                    onOversize: S[5] || (S[5] = () => k(vt)(T.$t("c2cTip51"))),
                    accept: "video/*",
                    "after-read": c
                }, {
                    "preview-cover": G(({
                        file: ee
                    }) => [o.value ? (i(), u("video", Xv, [e("source", {
                        src: o.value,
                        type: "video/ogg"
                    }, null, 8, Jv), e("source", {
                        src: o.value,
                        type: "video/mp4"
                    }, null, 8, e_), e("source", {
                        src: o.value,
                        type: "video/webm"
                    }, null, 8, t_)])) : $("v-if", !0)]),
                    default: G(() => [e("div", Yv, t(T.$t("c2cTip43")), 1)]),
                    _: 1
                }, 8, ["modelValue"])), w.value ? (i(), u("div", a_, t(T.$t("c2cTip44")), 1)) : $("v-if", !0)]), e("div", {
                    class: oe(["cmdBth", {
                        active: m.value
                    }]),
                    onClick: D
                }, t(T.$t("c2cState14")), 3)])])
            }
        }
    });
const o_ = ae(n_, [
        ["__scopeId", "data-v-5e595a70"],
        ["__file", "/usr/local/jenkins-prod/workspace/AR008-Pages-india-rajagame/src/views/wallet/Withdraw/c2cWrongAmount/index.vue"]
    ]),
    P_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: o_
    }, Symbol.toStringTag, {
        value: "Module"
    }));
export {
    dt as W, m_ as a, h_ as b, Qs as c, w_ as d, f_ as e, y_ as f, g_ as g, $_ as h, __ as i, k_ as j, b_ as k, C_ as l, T_ as m, N_ as n, S_ as o, I_ as p, A_ as q, W_ as r, B_ as s, U_ as t, D_ as u, P_ as v
};