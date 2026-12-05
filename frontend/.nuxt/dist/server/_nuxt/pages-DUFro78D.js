import { u as useApi, _ as _sfc_main$1 } from "./useApi-C6RxdzET.js";
import { defineComponent, ref, withCtx, unref, createVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, createTextVNode, createCommentVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass } from "vue/server-renderer";
import "./nuxt-link-C7zFe8Vw.js";
import "../server.mjs";
import "/tmp/brand-finance/frontend/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/tmp/brand-finance/frontend/node_modules/hookable/dist/index.mjs";
import "/tmp/brand-finance/frontend/node_modules/unctx/dist/index.mjs";
import "/tmp/brand-finance/frontend/node_modules/h3/dist/index.mjs";
import "vue-router";
import "/tmp/brand-finance/frontend/node_modules/defu/dist/defu.mjs";
import "/tmp/brand-finance/frontend/node_modules/klona/dist/index.mjs";
import "/tmp/brand-finance/frontend/node_modules/nuxt/node_modules/cookie-es/dist/index.mjs";
import "/tmp/brand-finance/frontend/node_modules/destr/dist/index.mjs";
import "/tmp/brand-finance/frontend/node_modules/ohash/dist/index.mjs";
import "/tmp/brand-finance/frontend/node_modules/@unhead/vue/dist/index.mjs";
import "./auth-DYZEGQz0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useApi();
    const currencies = ["SYP", "USD"];
    const data = ref(null);
    const pending = ref(true);
    const failed = ref(false);
    function moneyLine(totals) {
      return currencies.map((c) => `${totals[c]} ${c}`).join(" · ");
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppShell = _sfc_main$1;
      _push(ssrRenderComponent(_component_AppShell, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="page-head"${_scopeId}><h2${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.title"))}</h2></div>`);
            if (unref(pending)) {
              _push2(`<p class="loading"${_scopeId}>${ssrInterpolate(_ctx.$t("common.loading"))}</p>`);
            } else if (unref(failed)) {
              _push2(`<p class="flash err"${_scopeId}>${ssrInterpolate(_ctx.$t("common.loadError"))}</p>`);
            } else if (unref(data)) {
              _push2(`<!--[--><div class="cards"${_scopeId}><div class="stat-card"${_scopeId}><h3${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.collected"))}</h3><!--[-->`);
              ssrRenderList(currencies, (c) => {
                _push2(`<p class="amount"${_scopeId}>${ssrInterpolate(unref(data).totals.collected[c])}<span class="currency"${_scopeId}>${ssrInterpolate(c)}</span></p>`);
              });
              _push2(`<!--]--></div><div class="stat-card"${_scopeId}><h3${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.outstanding"))}</h3><!--[-->`);
              ssrRenderList(currencies, (c) => {
                _push2(`<p class="amount"${_scopeId}>${ssrInterpolate(unref(data).totals.outstanding[c])}<span class="currency"${_scopeId}>${ssrInterpolate(c)}</span></p>`);
              });
              _push2(`<!--]--></div><div class="stat-card"${_scopeId}><h3${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.commissionsMonth"))}</h3><!--[-->`);
              ssrRenderList(currencies, (c) => {
                _push2(`<p class="amount"${_scopeId}>${ssrInterpolate(unref(data).totals.commissions_this_month[c])}<span class="currency"${_scopeId}>${ssrInterpolate(c)}</span></p>`);
              });
              _push2(`<!--]--></div></div><div class="panel"${_scopeId}><h3${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.monthly"))}</h3><div class="table-wrap"${_scopeId}><table${_scopeId}><thead${_scopeId}><tr${_scopeId}><th${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.month"))}</th><!--[-->`);
              ssrRenderList(currencies, (c) => {
                _push2(`<th${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.collected"))} (${ssrInterpolate(c)})</th>`);
              });
              _push2(`<!--]--><!--[-->`);
              ssrRenderList(currencies, (c) => {
                _push2(`<th${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.commissions"))} (${ssrInterpolate(c)})</th>`);
              });
              _push2(`<!--]--></tr></thead><tbody${_scopeId}><!--[-->`);
              ssrRenderList(unref(data).monthly, (row) => {
                _push2(`<tr${_scopeId}><td${_scopeId}>${ssrInterpolate(row.month)}</td><!--[-->`);
                ssrRenderList(currencies, (c) => {
                  _push2(`<td${_scopeId}>${ssrInterpolate(row.collected[c])}</td>`);
                });
                _push2(`<!--]--><!--[-->`);
                ssrRenderList(currencies, (c) => {
                  _push2(`<td${_scopeId}>${ssrInterpolate(row.commissions[c])}</td>`);
                });
                _push2(`<!--]--></tr>`);
              });
              _push2(`<!--]--></tbody></table></div></div><div class="panel"${_scopeId}><h3${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.brandBalances"))}</h3>`);
              if (!unref(data).brands.length) {
                _push2(`<p class="empty"${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.empty"))}</p>`);
              } else {
                _push2(`<div class="table-wrap"${_scopeId}><table${_scopeId}><thead${_scopeId}><tr${_scopeId}><th${_scopeId}>${ssrInterpolate(_ctx.$t("brands.name"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("brands.status"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("brands.rate"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.paidTotal"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.pendingTotal"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.commissionTotal"))}</th></tr></thead><tbody${_scopeId}><!--[-->`);
                ssrRenderList(unref(data).brands, (b) => {
                  _push2(`<tr${_scopeId}><td${_scopeId}>${ssrInterpolate(b.name)}</td><td${_scopeId}><span class="${ssrRenderClass([b.status, "badge"])}"${_scopeId}>${ssrInterpolate(_ctx.$t(`brands.${b.status}`))}</span></td><td${_scopeId}>${ssrInterpolate(b.commission_rate)}</td><td${_scopeId}>${ssrInterpolate(moneyLine(b.paid_total))}</td><td${_scopeId}>${ssrInterpolate(moneyLine(b.pending_total))}</td><td${_scopeId}>${ssrInterpolate(moneyLine(b.commission_total))}</td></tr>`);
                });
                _push2(`<!--]--></tbody></table></div>`);
              }
              _push2(`</div><!--]-->`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode("div", { class: "page-head" }, [
                createVNode("h2", null, toDisplayString(_ctx.$t("dashboard.title")), 1)
              ]),
              unref(pending) ? (openBlock(), createBlock("p", {
                key: 0,
                class: "loading"
              }, toDisplayString(_ctx.$t("common.loading")), 1)) : unref(failed) ? (openBlock(), createBlock("p", {
                key: 1,
                class: "flash err"
              }, toDisplayString(_ctx.$t("common.loadError")), 1)) : unref(data) ? (openBlock(), createBlock(Fragment, { key: 2 }, [
                createVNode("div", { class: "cards" }, [
                  createVNode("div", { class: "stat-card" }, [
                    createVNode("h3", null, toDisplayString(_ctx.$t("dashboard.collected")), 1),
                    (openBlock(), createBlock(Fragment, null, renderList(currencies, (c) => {
                      return createVNode("p", {
                        key: c,
                        class: "amount"
                      }, [
                        createTextVNode(toDisplayString(unref(data).totals.collected[c]), 1),
                        createVNode("span", { class: "currency" }, toDisplayString(c), 1)
                      ]);
                    }), 64))
                  ]),
                  createVNode("div", { class: "stat-card" }, [
                    createVNode("h3", null, toDisplayString(_ctx.$t("dashboard.outstanding")), 1),
                    (openBlock(), createBlock(Fragment, null, renderList(currencies, (c) => {
                      return createVNode("p", {
                        key: c,
                        class: "amount"
                      }, [
                        createTextVNode(toDisplayString(unref(data).totals.outstanding[c]), 1),
                        createVNode("span", { class: "currency" }, toDisplayString(c), 1)
                      ]);
                    }), 64))
                  ]),
                  createVNode("div", { class: "stat-card" }, [
                    createVNode("h3", null, toDisplayString(_ctx.$t("dashboard.commissionsMonth")), 1),
                    (openBlock(), createBlock(Fragment, null, renderList(currencies, (c) => {
                      return createVNode("p", {
                        key: c,
                        class: "amount"
                      }, [
                        createTextVNode(toDisplayString(unref(data).totals.commissions_this_month[c]), 1),
                        createVNode("span", { class: "currency" }, toDisplayString(c), 1)
                      ]);
                    }), 64))
                  ])
                ]),
                createVNode("div", { class: "panel" }, [
                  createVNode("h3", null, toDisplayString(_ctx.$t("dashboard.monthly")), 1),
                  createVNode("div", { class: "table-wrap" }, [
                    createVNode("table", null, [
                      createVNode("thead", null, [
                        createVNode("tr", null, [
                          createVNode("th", null, toDisplayString(_ctx.$t("dashboard.month")), 1),
                          (openBlock(), createBlock(Fragment, null, renderList(currencies, (c) => {
                            return createVNode("th", {
                              key: `col-${c}`
                            }, toDisplayString(_ctx.$t("dashboard.collected")) + " (" + toDisplayString(c) + ")", 1);
                          }), 64)),
                          (openBlock(), createBlock(Fragment, null, renderList(currencies, (c) => {
                            return createVNode("th", {
                              key: `com-${c}`
                            }, toDisplayString(_ctx.$t("dashboard.commissions")) + " (" + toDisplayString(c) + ")", 1);
                          }), 64))
                        ])
                      ]),
                      createVNode("tbody", null, [
                        (openBlock(true), createBlock(Fragment, null, renderList(unref(data).monthly, (row) => {
                          return openBlock(), createBlock("tr", {
                            key: row.month
                          }, [
                            createVNode("td", null, toDisplayString(row.month), 1),
                            (openBlock(), createBlock(Fragment, null, renderList(currencies, (c) => {
                              return createVNode("td", {
                                key: `col-${c}`
                              }, toDisplayString(row.collected[c]), 1);
                            }), 64)),
                            (openBlock(), createBlock(Fragment, null, renderList(currencies, (c) => {
                              return createVNode("td", {
                                key: `com-${c}`
                              }, toDisplayString(row.commissions[c]), 1);
                            }), 64))
                          ]);
                        }), 128))
                      ])
                    ])
                  ])
                ]),
                createVNode("div", { class: "panel" }, [
                  createVNode("h3", null, toDisplayString(_ctx.$t("dashboard.brandBalances")), 1),
                  !unref(data).brands.length ? (openBlock(), createBlock("p", {
                    key: 0,
                    class: "empty"
                  }, toDisplayString(_ctx.$t("dashboard.empty")), 1)) : (openBlock(), createBlock("div", {
                    key: 1,
                    class: "table-wrap"
                  }, [
                    createVNode("table", null, [
                      createVNode("thead", null, [
                        createVNode("tr", null, [
                          createVNode("th", null, toDisplayString(_ctx.$t("brands.name")), 1),
                          createVNode("th", null, toDisplayString(_ctx.$t("brands.status")), 1),
                          createVNode("th", null, toDisplayString(_ctx.$t("brands.rate")), 1),
                          createVNode("th", null, toDisplayString(_ctx.$t("dashboard.paidTotal")), 1),
                          createVNode("th", null, toDisplayString(_ctx.$t("dashboard.pendingTotal")), 1),
                          createVNode("th", null, toDisplayString(_ctx.$t("dashboard.commissionTotal")), 1)
                        ])
                      ]),
                      createVNode("tbody", null, [
                        (openBlock(true), createBlock(Fragment, null, renderList(unref(data).brands, (b) => {
                          return openBlock(), createBlock("tr", {
                            key: b.id
                          }, [
                            createVNode("td", null, toDisplayString(b.name), 1),
                            createVNode("td", null, [
                              createVNode("span", {
                                class: ["badge", b.status]
                              }, toDisplayString(_ctx.$t(`brands.${b.status}`)), 3)
                            ]),
                            createVNode("td", null, toDisplayString(b.commission_rate), 1),
                            createVNode("td", null, toDisplayString(moneyLine(b.paid_total)), 1),
                            createVNode("td", null, toDisplayString(moneyLine(b.pending_total)), 1),
                            createVNode("td", null, toDisplayString(moneyLine(b.commission_total)), 1)
                          ]);
                        }), 128))
                      ])
                    ])
                  ]))
                ])
              ], 64)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=pages-DUFro78D.js.map
