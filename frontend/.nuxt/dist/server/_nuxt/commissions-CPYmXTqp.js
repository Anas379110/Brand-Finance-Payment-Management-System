import { u as useApi, _ as _sfc_main$1 } from "./useApi-C6RxdzET.js";
import { defineComponent, ref, reactive, withCtx, unref, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, withModifiers, withDirectives, Fragment, renderList, vModelSelect, vModelText, useSSRContext } from "vue";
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
  __name: "commissions",
  __ssrInlineRender: true,
  setup(__props) {
    const { request } = useApi();
    const { t } = useI18n();
    const entries = ref([]);
    const brands = ref([]);
    const pending = ref(true);
    const saving = ref(false);
    const showForm = ref(false);
    const flash = ref(null);
    const form = reactive({
      brand: null,
      order_ref: "",
      gross: "",
      currency: "SYP",
      rate: ""
    });
    async function load() {
      const data = await request("/commissions");
      entries.value = data.results;
      pending.value = false;
    }
    function startCreate() {
      Object.assign(form, { brand: brands.value[0]?.id ?? null, order_ref: "", gross: "", currency: "SYP", rate: "" });
      showForm.value = true;
    }
    async function save() {
      saving.value = true;
      flash.value = null;
      try {
        const payload = { ...form };
        if (payload.rate === "") delete payload.rate;
        await request("/commissions", { method: "POST", body: JSON.stringify(payload) });
        flash.value = { kind: "ok", text: t("commissions.created") };
        showForm.value = false;
        await load();
      } catch {
        flash.value = { kind: "err", text: t("commissions.error") };
      } finally {
        saving.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppShell = _sfc_main$1;
      _push(ssrRenderComponent(_component_AppShell, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="page-head"${_scopeId}><h2${_scopeId}>${ssrInterpolate(_ctx.$t("commissions.title"))}</h2><button class="btn"${_scopeId}>${ssrInterpolate(_ctx.$t("commissions.add"))}</button></div>`);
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
              _push2(`<!--]--></select></div><div class="field"${_scopeId}><label${_scopeId}>${ssrInterpolate(_ctx.$t("commissions.orderRef"))}</label><input${ssrRenderAttr("value", unref(form).order_ref)} required${_scopeId}></div></div><div class="form-row"${_scopeId}><div class="field"${_scopeId}><label${_scopeId}>${ssrInterpolate(_ctx.$t("commissions.gross"))}</label><input${ssrRenderAttr("value", unref(form).gross)} type="number" step="0.01" min="0.01" required${_scopeId}></div><div class="field"${_scopeId}><label${_scopeId}>${ssrInterpolate(_ctx.$t("payments.currency"))}</label><select${_scopeId}><option value="SYP"${ssrIncludeBooleanAttr(Array.isArray(unref(form).currency) ? ssrLooseContain(unref(form).currency, "SYP") : ssrLooseEqual(unref(form).currency, "SYP")) ? " selected" : ""}${_scopeId}>SYP</option><option value="USD"${ssrIncludeBooleanAttr(Array.isArray(unref(form).currency) ? ssrLooseContain(unref(form).currency, "USD") : ssrLooseEqual(unref(form).currency, "USD")) ? " selected" : ""}${_scopeId}>USD</option></select></div></div><div class="field"${_scopeId}><label${_scopeId}>${ssrInterpolate(_ctx.$t("commissions.rate"))}</label><input${ssrRenderAttr("value", unref(form).rate)} type="number" step="0.01" min="0" max="100"${_scopeId}><p class="hint"${_scopeId}>${ssrInterpolate(_ctx.$t("commissions.rateHint"))}</p></div><div class="form-actions"${_scopeId}><button class="btn" type="submit"${ssrIncludeBooleanAttr(unref(saving)) ? " disabled" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("commissions.save"))}</button><button class="btn ghost" type="button"${_scopeId}>${ssrInterpolate(_ctx.$t("commissions.cancel"))}</button></div></form></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="panel"${_scopeId}>`);
            if (unref(pending)) {
              _push2(`<p class="loading"${_scopeId}>${ssrInterpolate(_ctx.$t("common.loading"))}</p>`);
            } else if (!unref(entries).length) {
              _push2(`<p class="empty"${_scopeId}>${ssrInterpolate(_ctx.$t("commissions.empty"))}</p>`);
            } else {
              _push2(`<div class="table-wrap"${_scopeId}><table${_scopeId}><thead${_scopeId}><tr${_scopeId}><th${_scopeId}>${ssrInterpolate(_ctx.$t("payments.brand"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("commissions.orderRef"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("commissions.gross"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("commissions.rate"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("commissions.commission"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("commissions.net"))}</th></tr></thead><tbody${_scopeId}><!--[-->`);
              ssrRenderList(unref(entries), (c) => {
                _push2(`<tr${_scopeId}><td${_scopeId}>${ssrInterpolate(c.brand_name)}</td><td${_scopeId}>${ssrInterpolate(c.order_ref)}</td><td${_scopeId}>${ssrInterpolate(c.gross)} ${ssrInterpolate(c.currency)}</td><td${_scopeId}>${ssrInterpolate(c.rate)}</td><td${_scopeId}>${ssrInterpolate(c.commission)} ${ssrInterpolate(c.currency)}</td><td${_scopeId}>${ssrInterpolate(c.net)} ${ssrInterpolate(c.currency)}</td></tr>`);
              });
              _push2(`<!--]--></tbody></table></div>`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "page-head" }, [
                createVNode("h2", null, toDisplayString(_ctx.$t("commissions.title")), 1),
                createVNode("button", {
                  class: "btn",
                  onClick: startCreate
                }, toDisplayString(_ctx.$t("commissions.add")), 1)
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
                      createVNode("label", null, toDisplayString(_ctx.$t("commissions.orderRef")), 1),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => unref(form).order_ref = $event,
                        required: ""
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [vModelText, unref(form).order_ref]
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "form-row" }, [
                    createVNode("div", { class: "field" }, [
                      createVNode("label", null, toDisplayString(_ctx.$t("commissions.gross")), 1),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => unref(form).gross = $event,
                        type: "number",
                        step: "0.01",
                        min: "0.01",
                        required: ""
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [vModelText, unref(form).gross]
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
                  createVNode("div", { class: "field" }, [
                    createVNode("label", null, toDisplayString(_ctx.$t("commissions.rate")), 1),
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => unref(form).rate = $event,
                      type: "number",
                      step: "0.01",
                      min: "0",
                      max: "100"
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelText, unref(form).rate]
                    ]),
                    createVNode("p", { class: "hint" }, toDisplayString(_ctx.$t("commissions.rateHint")), 1)
                  ]),
                  createVNode("div", { class: "form-actions" }, [
                    createVNode("button", {
                      class: "btn",
                      type: "submit",
                      disabled: unref(saving)
                    }, toDisplayString(_ctx.$t("commissions.save")), 9, ["disabled"]),
                    createVNode("button", {
                      class: "btn ghost",
                      type: "button",
                      onClick: ($event) => showForm.value = false
                    }, toDisplayString(_ctx.$t("commissions.cancel")), 9, ["onClick"])
                  ])
                ], 32)
              ])) : createCommentVNode("", true),
              createVNode("div", { class: "panel" }, [
                unref(pending) ? (openBlock(), createBlock("p", {
                  key: 0,
                  class: "loading"
                }, toDisplayString(_ctx.$t("common.loading")), 1)) : !unref(entries).length ? (openBlock(), createBlock("p", {
                  key: 1,
                  class: "empty"
                }, toDisplayString(_ctx.$t("commissions.empty")), 1)) : (openBlock(), createBlock("div", {
                  key: 2,
                  class: "table-wrap"
                }, [
                  createVNode("table", null, [
                    createVNode("thead", null, [
                      createVNode("tr", null, [
                        createVNode("th", null, toDisplayString(_ctx.$t("payments.brand")), 1),
                        createVNode("th", null, toDisplayString(_ctx.$t("commissions.orderRef")), 1),
                        createVNode("th", null, toDisplayString(_ctx.$t("commissions.gross")), 1),
                        createVNode("th", null, toDisplayString(_ctx.$t("commissions.rate")), 1),
                        createVNode("th", null, toDisplayString(_ctx.$t("commissions.commission")), 1),
                        createVNode("th", null, toDisplayString(_ctx.$t("commissions.net")), 1)
                      ])
                    ]),
                    createVNode("tbody", null, [
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(entries), (c) => {
                        return openBlock(), createBlock("tr", {
                          key: c.id
                        }, [
                          createVNode("td", null, toDisplayString(c.brand_name), 1),
                          createVNode("td", null, toDisplayString(c.order_ref), 1),
                          createVNode("td", null, toDisplayString(c.gross) + " " + toDisplayString(c.currency), 1),
                          createVNode("td", null, toDisplayString(c.rate), 1),
                          createVNode("td", null, toDisplayString(c.commission) + " " + toDisplayString(c.currency), 1),
                          createVNode("td", null, toDisplayString(c.net) + " " + toDisplayString(c.currency), 1)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/commissions.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=commissions-CPYmXTqp.js.map
