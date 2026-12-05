import { u as useApi, _ as _sfc_main$1 } from "./useApi-C6RxdzET.js";
import { defineComponent, ref, withCtx, unref, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrIncludeBooleanAttr } from "vue/server-renderer";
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
  __name: "reports",
  __ssrInlineRender: true,
  setup(__props) {
    const { download } = useApi();
    const downloading = ref(false);
    const error = ref(false);
    async function downloadReport(path, filename) {
      downloading.value = true;
      error.value = false;
      try {
        await download(path, filename);
      } catch {
        error.value = true;
      } finally {
        downloading.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppShell = _sfc_main$1;
      _push(ssrRenderComponent(_component_AppShell, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="page-head"${_scopeId}><h2${_scopeId}>${ssrInterpolate(_ctx.$t("reports.title"))}</h2></div><p class="muted"${_scopeId}>${ssrInterpolate(_ctx.$t("reports.hint"))}</p><div class="cards"${_scopeId}><div class="stat-card report-card"${_scopeId}><h3${_scopeId}>${ssrInterpolate(_ctx.$t("nav.payments"))}</h3><button class="btn"${ssrIncludeBooleanAttr(unref(downloading)) ? " disabled" : ""}${_scopeId}>${ssrInterpolate(unref(downloading) ? _ctx.$t("reports.downloading") : _ctx.$t("reports.paymentsCsv"))}</button></div><div class="stat-card report-card"${_scopeId}><h3${_scopeId}>${ssrInterpolate(_ctx.$t("nav.commissions"))}</h3><button class="btn"${ssrIncludeBooleanAttr(unref(downloading)) ? " disabled" : ""}${_scopeId}>${ssrInterpolate(unref(downloading) ? _ctx.$t("reports.downloading") : _ctx.$t("reports.commissionsCsv"))}</button></div></div>`);
            if (unref(error)) {
              _push2(`<div class="flash err"${_scopeId}>${ssrInterpolate(_ctx.$t("common.loadError"))}</div>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode("div", { class: "page-head" }, [
                createVNode("h2", null, toDisplayString(_ctx.$t("reports.title")), 1)
              ]),
              createVNode("p", { class: "muted" }, toDisplayString(_ctx.$t("reports.hint")), 1),
              createVNode("div", { class: "cards" }, [
                createVNode("div", { class: "stat-card report-card" }, [
                  createVNode("h3", null, toDisplayString(_ctx.$t("nav.payments")), 1),
                  createVNode("button", {
                    class: "btn",
                    disabled: unref(downloading),
                    onClick: ($event) => downloadReport("/reports/payments.csv", "payments.csv")
                  }, toDisplayString(unref(downloading) ? _ctx.$t("reports.downloading") : _ctx.$t("reports.paymentsCsv")), 9, ["disabled", "onClick"])
                ]),
                createVNode("div", { class: "stat-card report-card" }, [
                  createVNode("h3", null, toDisplayString(_ctx.$t("nav.commissions")), 1),
                  createVNode("button", {
                    class: "btn",
                    disabled: unref(downloading),
                    onClick: ($event) => downloadReport("/reports/commissions.csv", "commissions.csv")
                  }, toDisplayString(unref(downloading) ? _ctx.$t("reports.downloading") : _ctx.$t("reports.commissionsCsv")), 9, ["disabled", "onClick"])
                ])
              ]),
              unref(error) ? (openBlock(), createBlock("div", {
                key: 0,
                class: "flash err"
              }, toDisplayString(_ctx.$t("common.loadError")), 1)) : createCommentVNode("", true)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/reports.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=reports-BgcLHx08.js.map
