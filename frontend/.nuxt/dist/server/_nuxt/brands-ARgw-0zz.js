import { u as useApi, _ as _sfc_main$1 } from "./useApi-C6RxdzET.js";
import { defineComponent, ref, reactive, watch, withCtx, unref, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, withModifiers, withDirectives, vModelText, vModelSelect, isRef, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList } from "vue/server-renderer";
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
  __name: "brands",
  __ssrInlineRender: true,
  setup(__props) {
    const { request } = useApi();
    const { t } = useI18n();
    const brands = ref([]);
    const pending = ref(true);
    const saving = ref(false);
    const showForm = ref(false);
    const editingId = ref(null);
    const search = ref("");
    const statusFilter = ref("");
    const flash = ref(null);
    const form = reactive({
      name: "",
      contact_email: "",
      contact_phone: "",
      status: "active",
      commission_rate: "10.00"
    });
    let searchTimer;
    watch([search, statusFilter], () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(load, 300);
    });
    async function load() {
      const params = new URLSearchParams();
      if (search.value) params.set("search", search.value);
      if (statusFilter.value) params.set("status", statusFilter.value);
      const data = await request(`/brands?${params.toString()}`);
      brands.value = data.results;
      pending.value = false;
    }
    function startCreate() {
      editingId.value = null;
      Object.assign(form, { name: "", contact_email: "", contact_phone: "", status: "active", commission_rate: "10.00" });
      showForm.value = true;
    }
    function startEdit(b) {
      editingId.value = b.id;
      Object.assign(form, {
        name: b.name,
        contact_email: b.contact_email,
        contact_phone: b.contact_phone,
        status: b.status,
        commission_rate: b.commission_rate
      });
      showForm.value = true;
    }
    async function save() {
      saving.value = true;
      flash.value = null;
      try {
        if (editingId.value) {
          await request(`/brands/${editingId.value}`, { method: "PATCH", body: JSON.stringify(form) });
          flash.value = { kind: "ok", text: t("brands.updated") };
        } else {
          await request("/brands", { method: "POST", body: JSON.stringify(form) });
          flash.value = { kind: "ok", text: t("brands.created") };
        }
        showForm.value = false;
        await load();
      } catch {
        flash.value = { kind: "err", text: t("brands.error") };
      } finally {
        saving.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppShell = _sfc_main$1;
      _push(ssrRenderComponent(_component_AppShell, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="page-head"${_scopeId}><h2${_scopeId}>${ssrInterpolate(_ctx.$t("brands.title"))}</h2><button class="btn"${_scopeId}>${ssrInterpolate(_ctx.$t("brands.add"))}</button></div>`);
            if (unref(flash)) {
              _push2(`<div class="${ssrRenderClass([unref(flash).kind, "flash"])}"${_scopeId}>${ssrInterpolate(unref(flash).text)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(showForm)) {
              _push2(`<div class="panel"${_scopeId}><form class="stack"${_scopeId}><div class="form-row"${_scopeId}><div class="field"${_scopeId}><label${_scopeId}>${ssrInterpolate(_ctx.$t("brands.name"))}</label><input${ssrRenderAttr("value", unref(form).name)} required${_scopeId}></div><div class="field"${_scopeId}><label${_scopeId}>${ssrInterpolate(_ctx.$t("brands.rate"))}</label><input${ssrRenderAttr("value", unref(form).commission_rate)} type="number" step="0.01" min="0" max="100" required${_scopeId}></div></div><div class="form-row"${_scopeId}><div class="field"${_scopeId}><label${_scopeId}>${ssrInterpolate(_ctx.$t("brands.email"))}</label><input${ssrRenderAttr("value", unref(form).contact_email)} type="email"${_scopeId}></div><div class="field"${_scopeId}><label${_scopeId}>${ssrInterpolate(_ctx.$t("brands.phone"))}</label><input${ssrRenderAttr("value", unref(form).contact_phone)}${_scopeId}></div></div><div class="field"${_scopeId}><label${_scopeId}>${ssrInterpolate(_ctx.$t("brands.status"))}</label><select${_scopeId}><option value="active"${ssrIncludeBooleanAttr(Array.isArray(unref(form).status) ? ssrLooseContain(unref(form).status, "active") : ssrLooseEqual(unref(form).status, "active")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("brands.active"))}</option><option value="suspended"${ssrIncludeBooleanAttr(Array.isArray(unref(form).status) ? ssrLooseContain(unref(form).status, "suspended") : ssrLooseEqual(unref(form).status, "suspended")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("brands.suspended"))}</option></select></div><div class="form-actions"${_scopeId}><button class="btn" type="submit"${ssrIncludeBooleanAttr(unref(saving)) ? " disabled" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("brands.save"))}</button><button class="btn ghost" type="button"${_scopeId}>${ssrInterpolate(_ctx.$t("brands.cancel"))}</button></div></form></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="panel"${_scopeId}><div class="toolbar"${_scopeId}><input${ssrRenderAttr("value", unref(search))}${ssrRenderAttr("placeholder", _ctx.$t("brands.search"))}${_scopeId}><select${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(statusFilter)) ? ssrLooseContain(unref(statusFilter), "") : ssrLooseEqual(unref(statusFilter), "")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("payments.allStatuses"))}</option><option value="active"${ssrIncludeBooleanAttr(Array.isArray(unref(statusFilter)) ? ssrLooseContain(unref(statusFilter), "active") : ssrLooseEqual(unref(statusFilter), "active")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("brands.active"))}</option><option value="suspended"${ssrIncludeBooleanAttr(Array.isArray(unref(statusFilter)) ? ssrLooseContain(unref(statusFilter), "suspended") : ssrLooseEqual(unref(statusFilter), "suspended")) ? " selected" : ""}${_scopeId}>${ssrInterpolate(_ctx.$t("brands.suspended"))}</option></select></div>`);
            if (unref(pending)) {
              _push2(`<p class="loading"${_scopeId}>${ssrInterpolate(_ctx.$t("common.loading"))}</p>`);
            } else if (!unref(brands).length) {
              _push2(`<p class="empty"${_scopeId}>${ssrInterpolate(_ctx.$t("dashboard.empty"))}</p>`);
            } else {
              _push2(`<div class="table-wrap"${_scopeId}><table${_scopeId}><thead${_scopeId}><tr${_scopeId}><th${_scopeId}>${ssrInterpolate(_ctx.$t("brands.name"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("brands.email"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("brands.phone"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("brands.rate"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("brands.status"))}</th><th${_scopeId}>${ssrInterpolate(_ctx.$t("brands.actions"))}</th></tr></thead><tbody${_scopeId}><!--[-->`);
              ssrRenderList(unref(brands), (b) => {
                _push2(`<tr${_scopeId}><td${_scopeId}>${ssrInterpolate(b.name)}</td><td${_scopeId}>${ssrInterpolate(b.contact_email)}</td><td${_scopeId}>${ssrInterpolate(b.contact_phone)}</td><td${_scopeId}>${ssrInterpolate(b.commission_rate)}</td><td${_scopeId}><span class="${ssrRenderClass([b.status, "badge"])}"${_scopeId}>${ssrInterpolate(_ctx.$t(`brands.${b.status}`))}</span></td><td${_scopeId}><button class="btn small ghost"${_scopeId}>${ssrInterpolate(_ctx.$t("brands.edit"))}</button></td></tr>`);
              });
              _push2(`<!--]--></tbody></table></div>`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "page-head" }, [
                createVNode("h2", null, toDisplayString(_ctx.$t("brands.title")), 1),
                createVNode("button", {
                  class: "btn",
                  onClick: startCreate
                }, toDisplayString(_ctx.$t("brands.add")), 1)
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
                      createVNode("label", null, toDisplayString(_ctx.$t("brands.name")), 1),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => unref(form).name = $event,
                        required: ""
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [vModelText, unref(form).name]
                      ])
                    ]),
                    createVNode("div", { class: "field" }, [
                      createVNode("label", null, toDisplayString(_ctx.$t("brands.rate")), 1),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => unref(form).commission_rate = $event,
                        type: "number",
                        step: "0.01",
                        min: "0",
                        max: "100",
                        required: ""
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [vModelText, unref(form).commission_rate]
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "form-row" }, [
                    createVNode("div", { class: "field" }, [
                      createVNode("label", null, toDisplayString(_ctx.$t("brands.email")), 1),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => unref(form).contact_email = $event,
                        type: "email"
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [vModelText, unref(form).contact_email]
                      ])
                    ]),
                    createVNode("div", { class: "field" }, [
                      createVNode("label", null, toDisplayString(_ctx.$t("brands.phone")), 1),
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => unref(form).contact_phone = $event
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [vModelText, unref(form).contact_phone]
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "field" }, [
                    createVNode("label", null, toDisplayString(_ctx.$t("brands.status")), 1),
                    withDirectives(createVNode("select", {
                      "onUpdate:modelValue": ($event) => unref(form).status = $event
                    }, [
                      createVNode("option", { value: "active" }, toDisplayString(_ctx.$t("brands.active")), 1),
                      createVNode("option", { value: "suspended" }, toDisplayString(_ctx.$t("brands.suspended")), 1)
                    ], 8, ["onUpdate:modelValue"]), [
                      [vModelSelect, unref(form).status]
                    ])
                  ]),
                  createVNode("div", { class: "form-actions" }, [
                    createVNode("button", {
                      class: "btn",
                      type: "submit",
                      disabled: unref(saving)
                    }, toDisplayString(_ctx.$t("brands.save")), 9, ["disabled"]),
                    createVNode("button", {
                      class: "btn ghost",
                      type: "button",
                      onClick: ($event) => showForm.value = false
                    }, toDisplayString(_ctx.$t("brands.cancel")), 9, ["onClick"])
                  ])
                ], 32)
              ])) : createCommentVNode("", true),
              createVNode("div", { class: "panel" }, [
                createVNode("div", { class: "toolbar" }, [
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => isRef(search) ? search.value = $event : null,
                    placeholder: _ctx.$t("brands.search")
                  }, null, 8, ["onUpdate:modelValue", "placeholder"]), [
                    [vModelText, unref(search)]
                  ]),
                  withDirectives(createVNode("select", {
                    "onUpdate:modelValue": ($event) => isRef(statusFilter) ? statusFilter.value = $event : null
                  }, [
                    createVNode("option", { value: "" }, toDisplayString(_ctx.$t("payments.allStatuses")), 1),
                    createVNode("option", { value: "active" }, toDisplayString(_ctx.$t("brands.active")), 1),
                    createVNode("option", { value: "suspended" }, toDisplayString(_ctx.$t("brands.suspended")), 1)
                  ], 8, ["onUpdate:modelValue"]), [
                    [vModelSelect, unref(statusFilter)]
                  ])
                ]),
                unref(pending) ? (openBlock(), createBlock("p", {
                  key: 0,
                  class: "loading"
                }, toDisplayString(_ctx.$t("common.loading")), 1)) : !unref(brands).length ? (openBlock(), createBlock("p", {
                  key: 1,
                  class: "empty"
                }, toDisplayString(_ctx.$t("dashboard.empty")), 1)) : (openBlock(), createBlock("div", {
                  key: 2,
                  class: "table-wrap"
                }, [
                  createVNode("table", null, [
                    createVNode("thead", null, [
                      createVNode("tr", null, [
                        createVNode("th", null, toDisplayString(_ctx.$t("brands.name")), 1),
                        createVNode("th", null, toDisplayString(_ctx.$t("brands.email")), 1),
                        createVNode("th", null, toDisplayString(_ctx.$t("brands.phone")), 1),
                        createVNode("th", null, toDisplayString(_ctx.$t("brands.rate")), 1),
                        createVNode("th", null, toDisplayString(_ctx.$t("brands.status")), 1),
                        createVNode("th", null, toDisplayString(_ctx.$t("brands.actions")), 1)
                      ])
                    ]),
                    createVNode("tbody", null, [
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(brands), (b) => {
                        return openBlock(), createBlock("tr", {
                          key: b.id
                        }, [
                          createVNode("td", null, toDisplayString(b.name), 1),
                          createVNode("td", null, toDisplayString(b.contact_email), 1),
                          createVNode("td", null, toDisplayString(b.contact_phone), 1),
                          createVNode("td", null, toDisplayString(b.commission_rate), 1),
                          createVNode("td", null, [
                            createVNode("span", {
                              class: ["badge", b.status]
                            }, toDisplayString(_ctx.$t(`brands.${b.status}`)), 3)
                          ]),
                          createVNode("td", null, [
                            createVNode("button", {
                              class: "btn small ghost",
                              onClick: ($event) => startEdit(b)
                            }, toDisplayString(_ctx.$t("brands.edit")), 9, ["onClick"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/brands.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=brands-ARgw-0zz.js.map
