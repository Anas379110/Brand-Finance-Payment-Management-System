import { u as useApi, _ as _sfc_main$1 } from "./useApi-C6RxdzET.js";
import { defineComponent, ref, reactive, watch, withCtx, unref, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, withModifiers, withDirectives, Fragment, renderList, vModelSelect, vModelText, isRef, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderList, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from "vue/server-renderer";
import { a as useI18n } from "../server.mjs";
import "./nuxt-link-C7zFe8Vw.js";
import "/tmp/brand-finance/frontend/node_modules/defu/dist/defu.mjs";
import "./auth-DYZEGQz0.js";
import "/tmp/brand-finance/frontend/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/tmp/brand-finance/frontend/node_modules/hookable/dist/index.mjs";
import "/tmp/brand-finance/frontend/node_modules/unctx/dist/index.mjs";
import "/tmp/brand-finance/frontend/node_modules/h3/dist/index.mjs";
import "vue-router";
import "/tmp/brand-finance/frontend/node_modules/klona/dist/index.mjs";
import "/tmp/brand-finance/frontend/node_modules/nuxt/node_modules/cookie-es/dist/index.mjs";
import "/tmp/brand-finance/frontend/node_modules/destr/dist/index.mjs";
import "/tmp/brand-finance/frontend/node_modules/ohash/dist/index.mjs";
import "/tmp/brand-finance/frontend/node_modules/@unhead/vue/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "payments",
  __ssrInlineRender: true,
  setup(__props) {
    const { request } = useApi();
    const { t } = useI18n();
    const payments = ref([]);
    const brands = ref([]);
    const pending = ref(true);
    const saving = ref(false);
    const showForm = ref(false);
    const brandFilter = ref("");
    const statusFilter = ref("");
    const flash = ref(null);
    const form = reactive({
      brand: null,
      amount: "",
      currency: "SYP",
      period: (/* @__PURE__ */ new Date()).toISOString().slice(0, 7),
      method: "cash",
      status: "pending",
      note: ""
    });
    watch([brandFilter, statusFilter], load);
    function methodLabel(m) {
      const map = { cash: "payments.cash", bank: "payments.bank", sham_cash: "payments.shamCash", stripe: "payments.stripe" };
      return t(map[m] || m);
    }
    async function load() {
      const params = new URLSearchParams();
      if (brandFilter.value) params.set("brand", brandFilter.value);
      if (statusFilter.value) params.set("status", statusFilter.value);
      const data = await request(`/payments?${params.toString()}`);
      payments.value = data.results;
      pending.value = false;
    }
    function startCreate() {
      Object.assign(form, {
        brand: brands.value[0]?.id ?? null,
        amount: "",
        currency: "SYP",
        period: (/* @__PURE__ */ new Date()).toISOString().slice(0, 7),
        method: "cash",
        status: "pending",
        note: ""
      });
      showForm.value = true;
    }
    async function save() {
      saving.value = true;
      flash.value = null;
      try {
        await request("/payments", { method: "POST", body: JSON.stringify(form) });
        flash.value = { kind: "ok", text: t("payments.created") };
        showForm.value = false;
        await load();
      } catch {
        flash.value = { kind: "err", text: t("payments.error") };
      } finally {
        saving.value = false;
      }
    }
    async function markPaid(p) {
      try {
        await request(`/payments/${p.id}`, {
          method: "PATCH",
          body: JSON.stringify({ status: "paid", paid_at: (/* @__PURE__ */ new Date()).toISOString() })
        });
        flash.value = { kind: "ok", text: t("payments.updated") };
        await load();
      } catch {
        flash.value = { kind: "err", text: t("payments.error") };
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppShell = _sfc_main$1;
      _push(ssrRenderComponent(_component_AppShell, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="page-head"${_scopeId}><h2${_scopeId}>${ssrInterpolate(_ctx.$t("payments.title"))}</h2><button class="btn"${_scopeId}>${ssrInterpolate(_ctx.$t("payments.add"))}</button></div>`);
            if (unref(flash)) {
              _push2(`<div class="${ssrRenderClass([unref(flash).kind, "flash"])}"${_scopeId}>${ssrInterpolate(unref(flash).text)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(showForm)) {
              _push2(`<div class="panel"${_scopeId}><form class="stack"${_scopeId}><div class="form-row"${_scopeId}><div class="field"${_scopeId}><label${_scopeId}>${ssrInterpolate(_ctx.$t("payments.brand"))}</label><select required${_scopeId}><!--[-->`);
              ssrRenderList(unref(brands), (b) => {
                _push2(`<option${ssrRenderAttr("value", b.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).brand) ? ssrLooseContain(unref(form).brand, b.id) : ssrLooseEqual(unref(form).brand, b.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(b.name)}</option>`);
              });
              _push2(`<!--]--></select></div><div class="field"${_scopeId}><label${_scopeId}>${ssrInterpolate(_ctx.$t("payments.period"))}</label><input${ssrRenderAttr("value", unref(form).period)} placeholder="2026-12" required pattern="\\d{4}-(0[1-9]|1[0-2])"${_scopeId}></div></div><div class="form-row"${_scopeId}><div class="field"${_scopeId}><label${_scopeId}>${ssrInterpolate(_ctx.$t("payments.amount"))}</label><input${ssrRenderAttr("value", unref(form).amount)} type="number" step="0.01" min="0.01" required${_scopeId}></div><div class="field"${_scopeId}><label${_scopeId}>${ssrInterpolate(_ctx.$t("payments.currency"))}</label><select${_scopeId}><option value="SYP"${ssrIncludeBooleanAttr(Array.isArray(unref(form).currency) ? ssrLooseContain(unref(form).currency, "SYP") : ssrLooseEqual(unref(form).currency, "SYP")) ? " selected" : ""}${_scopeId}>SYP</option><option value="USD"${ssrIncludeBooleanAttr(Array.isArray(unref(form).currency) ? ssrLooseContain(unref(form).currency, "USD") : ssrLooseEqual(unref(form).currency, "USD")) ? " selected" : ""}${_scopeId}>USD</option></select></div></div><div class="form-row"${_scopeId}><div class="field"${_scopeId}><label${_scopeId}>${ssrInterpolate(_ctx.$t("payments.method"))}</label><select${_scopeId}><option value="cash"${ssrIncludeBooleanAttr(Array.isArray(unref(form).method) ? ssrLooseContain(unref(form).method, "cash") : ssrLooseEqual(unref(form).method, "cash")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("payments.cash"))}</option><option value="bank"${ssrIncludeBooleanAttr(Array.isArray(unref(form).method) ? ssrLooseContain(unref(form).method, "bank") : ssrLooseEqual(unref(form).method, "bank")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("payments.bank"))}</option><option value="sham_cash"${ssrIncludeBooleanAttr(Array.isArray(unref(form).method) ? ssrLooseContain(unref(form).method, "sham_cash") : ssrLooseEqual(unref(form).method, "sham_cash")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("payments.shamCash"))}</option><option value="stripe"${ssrIncludeBooleanAttr(Array.isArray(unref(form).method) ? ssrLooseContain(unref(form).method, "stripe") : ssrLooseEqual(unref(form).method, "stripe")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("payments.stripe"))}</option></select></div><div class="field"${_scopeId}><label${_scopeId}>${ssrInterpolate(_ctx.$t("payments.status"))}</label><select${_scopeId}><option value="pending"${ssrIncludeBooleanAttr(Array.isArray(unref(form).status) ? ssrLooseContain(unref(form).status, "pending") : ssrLooseEqual(unref(form).status, "pending")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("payments.pending"))}</option><option value="paid"${ssrIncludeBooleanAttr(Array.isArray(unref(form).status) ? ssrLooseContain(unref(form).status, "paid") : ssrLooseEqual(unref(form).status, "paid")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("payments.paid"))}</option><option value="failed"${ssrIncludeBooleanAttr(Array.isArray(unref(form).status) ? ssrLooseContain(unref(form).status, "failed") : ssrLooseEqual(unref(form).status, "failed")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("payments.failed"))}</option></select></div></div><div class="field"${_scopeId}><label${_scopeId}>${ssrInterpolate(_ctx.$t("payments.note"))}</label><input${ssrRenderAttr("value", unref(form).note)}${_scopeId}></div><div class="form-actions"${_scopeId}><button class="btn" type="submit"${ssrIncludeBooleanAttr(unref(saving)) ? " disabled" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("payments.save"))}</button><button class="btn ghost" type="button"${_scopeId}>${ssrInterpolate(_ctx.$t("payments.cancel"))}</button></div></form></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="panel"${_scopeId}><div class="toolbar"${_scopeId}><select${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(brandFilter)) ? ssrLooseContain(unref(brandFilter), "") : ssrLooseEqual(unref(brandFilter), "")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("payments.brand"))}: —</option><!--[-->`);
            ssrRenderList(unref(brands), (b) => {
              _push2(`<option${ssrRenderAttr("value", String(b.id))}${ssrIncludeBooleanAttr(Array.isArray(unref(brandFilter)) ? ssrLooseContain(unref(brandFilter), String(b.id)) : ssrLooseEqual(unref(brandFilter), String(b.id))) ? " selected" : ""}${_scopeId}>${ssrInterpolate(b.name)}</option>`);
            });
            _push2(`<!--]--></select><select${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(statusFilter)) ? ssrLooseContain(unref(statusFilter), "") : ssrLooseEqual(unref(statusFilter), "")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("payments.allStatuses"))}</option><option value="pending"${ssrIncludeBooleanAttr(Array.isArray(unref(statusFilter)) ? ssrLooseContain(unref(statusFilter), "pending") : ssrLooseEqual(unref(statusFilter), "pending")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("payments.pending"))}</option><option value="paid"${ssrIncludeBooleanAttr(Array.isArray(unref(statusFilter)) ? ssrLooseContain(unref(statusFilter), "paid") : ssrLooseEqual(unref(statusFilter), "paid")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("payments.paid"))}</option><option value="failed"${ssrIncludeBooleanAttr(Array.isArray(unref(statusFilter)) ? ssrLooseContain(unref(statusFilter), "failed") : ssrLooseEqual(unref(statusFilter), "failed")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("payments.failed"))}</option></select></div>`);
            if (unref(pending)) {
              _push2(`<p class="loading"${_scopeId}>${ssrInterpolate(_ctx.$t("common.loading"))}</p>`);
            } else if (!unref(payments).length) {
              _push2(`<p class="empty"${_scopeId}>${ssrInterpolate(_ctx.$t("payments.empty"))}</p>`);
            } else {
              _push2(`<div class="table-wrap"${_scopeId}><table${_scopeId}><thead${_scopeId}><tr${_scopeId}><th${_scopeId}>${ssrInterpolate(_ctx.$t("payments.brand"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("payments.amount"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("payments.period"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("payments.method"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("payments.status"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("payments.note"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("brands.actions"))}</th></tr></thead><tbody${_scopeId}><!--[-->`);
              ssrRenderList(unref(payments), (p) => {
                _push2(`<tr${_scopeId}><td${_scopeId}>${ssrInterpolate(p.brand_name)}</td><td${_scopeId}>${ssrInterpolate(p.amount)} ${ssrInterpolate(p.currency)}</td><td${_scopeId}>${ssrInterpolate(p.period)}</td><td${_scopeId}>${ssrInterpolate(methodLabel(p.method))}</td><td${_scopeId}><span class="${ssrRenderClass([p.status, "badge"])}"${_scopeId}>${ssrInterpolate(_ctx.$t(`payments.${p.status}`))}</span></td><td class="muted"${_scopeId}>${ssrInterpolate(p.note)}</td><td${_scopeId}>`);
                if (p.status === "pending") {
                  _push2(`<button class="btn small"${_scopeId}>${ssrInterpolate(_ctx.$t("payments.markPaid"))}</button>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</td></tr>`);
              });
              _push2(`<!--]--></tbody></table></div>`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "page-head" }, [
                createVNode("h2", null, toDisplayString(_ctx.$t("payments.title")), 1),
                createVNode("button", {
                  class: "btn",
                  onClick: startCreate
                }, toDisplayString(_ctx.$t("payments.add")), 1)
              ]),
              unref(flash) ? (openBlock(), createBlock("div", {
                key: 0,
                class: ["flash", unref(flash).kind]
              }, toDisplayString(unref(flash).text), 3)) : createCommentVNode("", true),
              unref(showForm) ? (openBlock(), createBlock("div", {
                key: 1,
                class: "panel"
              }, [
                createVNode("form", {
                  class: "stack",
                  onSubmit: withModifiers(save, ["prevent"])
                }, [
                  createVNode("div", { class: "form-row" }, [
                    createVNode("div", { class: "field" }, [
                      createVNode("label", null, toDisplayString(_ctx.$t("payments.brand")), 1),
                      withDirectives(createVNode("select", {
                        "onUpdate:modelValue": ($event) => unref(form).brand = $event,
                        required: ""
                      }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(unref(brands), (b) => {
                          return openBlock(), createBlock("option", {
                            key: b.id,
                            value: b.id
                          }, toDisplayString(b.name), 9, ["value"]);
                        }), 128))
                      ], 8, ["onUpdate:modelValue"]), [
                        [vModelSelect, unref(form).brand]
                      ])
                    ]),
                    createVNode("div", { class: "field" }, [
                      createVNode("label", null, toDisplayString(_ctx.$t("payments.period")), 1),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => unref(form).period = $event,
                        placeholder: "2026-12",
                        required: "",
                        pattern: "\\d{4}-(0[1-9]|1[0-2])"
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [vModelText, unref(form).period]
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "form-row" }, [
                    createVNode("div", { class: "field" }, [
                      createVNode("label", null, toDisplayString(_ctx.$t("payments.amount")), 1),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => unref(form).amount = $event,
                        type: "number",
                        step: "0.01",
                        min: "0.01",
                        required: ""
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [vModelText, unref(form).amount]
                      ])
                    ]),
                    createVNode("div", { class: "field" }, [
                      createVNode("label", null, toDisplayString(_ctx.$t("payments.currency")), 1),
                      withDirectives(createVNode("select", {
                        "onUpdate:modelValue": ($event) => unref(form).currency = $event
                      }, [
                        createVNode("option", { value: "SYP" }, "SYP"),
                        createVNode("option", { value: "USD" }, "USD")
                      ], 8, ["onUpdate:modelValue"]), [
                        [vModelSelect, unref(form).currency]
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "form-row" }, [
                    createVNode("div", { class: "field" }, [
                      createVNode("label", null, toDisplayString(_ctx.$t("payments.method")), 1),
                      withDirectives(createVNode("select", {
                        "onUpdate:modelValue": ($event) => unref(form).method = $event
                      }, [
                        createVNode("option", { value: "cash" }, toDisplayString(_ctx.$t("payments.cash")), 1),
                        createVNode("option", { value: "bank" }, toDisplayString(_ctx.$t("payments.bank")), 1),
                        createVNode("option", { value: "sham_cash" }, toDisplayString(_ctx.$t("payments.shamCash")), 1),
                        createVNode("option", { value: "stripe" }, toDisplayString(_ctx.$t("payments.stripe")), 1)
                      ], 8, ["onUpdate:modelValue"]), [
                        [vModelSelect, unref(form).method]
                      ])
                    ]),
                    createVNode("div", { class: "field" }, [
                      createVNode("label", null, toDisplayString(_ctx.$t("payments.status")), 1),
                      withDirectives(createVNode("select", {
                        "onUpdate:modelValue": ($event) => unref(form).status = $event
                      }, [
                        createVNode("option", { value: "pending" }, toDisplayString(_ctx.$t("payments.pending")), 1),
                        createVNode("option", { value: "paid" }, toDisplayString(_ctx.$t("payments.paid")), 1),
                        createVNode("option", { value: "failed" }, toDisplayString(_ctx.$t("payments.failed")), 1)
                      ], 8, ["onUpdate:modelValue"]), [
                        [vModelSelect, unref(form).status]
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "field" }, [
                    createVNode("label", null, toDisplayString(_ctx.$t("payments.note")), 1),
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => unref(form).note = $event
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelText, unref(form).note]
                    ])
                  ]),
                  createVNode("div", { class: "form-actions" }, [
                    createVNode("button", {
                      class: "btn",
                      type: "submit",
                      disabled: unref(saving)
                    }, toDisplayString(_ctx.$t("payments.save")), 9, ["disabled"]),
                    createVNode("button", {
                      class: "btn ghost",
                      type: "button",
                      onClick: ($event) => showForm.value = false
                    }, toDisplayString(_ctx.$t("payments.cancel")), 9, ["onClick"])
                  ])
                ], 32)
              ])) : createCommentVNode("", true),
              createVNode("div", { class: "panel" }, [
                createVNode("div", { class: "toolbar" }, [
                  withDirectives(createVNode("select", {
                    "onUpdate:modelValue": ($event) => isRef(brandFilter) ? brandFilter.value = $event : null
                  }, [
                    createVNode("option", { value: "" }, toDisplayString(_ctx.$t("payments.brand")) + ": —", 1),
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(brands), (b) => {
                      return openBlock(), createBlock("option", {
                        key: b.id,
                        value: String(b.id)
                      }, toDisplayString(b.name), 9, ["value"]);
                    }), 128))
                  ], 8, ["onUpdate:modelValue"]), [
                    [vModelSelect, unref(brandFilter)]
                  ]),
                  withDirectives(createVNode("select", {
                    "onUpdate:modelValue": ($event) => isRef(statusFilter) ? statusFilter.value = $event : null
                  }, [
                    createVNode("option", { value: "" }, toDisplayString(_ctx.$t("payments.allStatuses")), 1),
                    createVNode("option", { value: "pending" }, toDisplayString(_ctx.$t("payments.pending")), 1),
                    createVNode("option", { value: "paid" }, toDisplayString(_ctx.$t("payments.paid")), 1),
                    createVNode("option", { value: "failed" }, toDisplayString(_ctx.$t("payments.failed")), 1)
                  ], 8, ["onUpdate:modelValue"]), [
                    [vModelSelect, unref(statusFilter)]
                  ])
                ]),
                unref(pending) ? (openBlock(), createBlock("p", {
                  key: 0,
                  class: "loading"
                }, toDisplayString(_ctx.$t("common.loading")), 1)) : !unref(payments).length ? (openBlock(), createBlock("p", {
                  key: 1,
                  class: "empty"
                }, toDisplayString(_ctx.$t("payments.empty")), 1)) : (openBlock(), createBlock("div", {
                  key: 2,
                  class: "table-wrap"
                }, [
                  createVNode("table", null, [
                    createVNode("thead", null, [
                      createVNode("tr", null, [
                        createVNode("th", null, toDisplayString(_ctx.$t("payments.brand")), 1),
                        createVNode("th", null, toDisplayString(_ctx.$t("payments.amount")), 1),
                        createVNode("th", null, toDisplayString(_ctx.$t("payments.period")), 1),
                        createVNode("th", null, toDisplayString(_ctx.$t("payments.method")), 1),
                        createVNode("th", null, toDisplayString(_ctx.$t("payments.status")), 1),
                        createVNode("th", null, toDisplayString(_ctx.$t("payments.note")), 1),
                        createVNode("th", null, toDisplayString(_ctx.$t("brands.actions")), 1)
                      ])
                    ]),
                    createVNode("tbody", null, [
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(payments), (p) => {
                        return openBlock(), createBlock("tr", {
                          key: p.id
                        }, [
                          createVNode("td", null, toDisplayString(p.brand_name), 1),
                          createVNode("td", null, toDisplayString(p.amount) + " " + toDisplayString(p.currency), 1),
                          createVNode("td", null, toDisplayString(p.period), 1),
                          createVNode("td", null, toDisplayString(methodLabel(p.method)), 1),
                          createVNode("td", null, [
                            createVNode("span", {
                              class: ["badge", p.status]
                            }, toDisplayString(_ctx.$t(`payments.${p.status}`)), 3)
                          ]),
                          createVNode("td", { class: "muted" }, toDisplayString(p.note), 1),
                          createVNode("td", null, [
                            p.status === "pending" ? (openBlock(), createBlock("button", {
                              key: 0,
                              class: "btn small",
                              onClick: ($event) => markPaid(p)
                            }, toDisplayString(_ctx.$t("payments.markPaid")), 9, ["onClick"])) : createCommentVNode("", true)
                          ])
                        ]);
                      }), 128))
                    ])
                  ])
                ]))
              ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/payments.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=payments-BuKZ3es3.js.map
