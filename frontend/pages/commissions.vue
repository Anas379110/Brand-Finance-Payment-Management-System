<template>
  <AppShell>
    <div class="page-head">
      <h2>{{ $t("commissions.title") }}</h2>
      <button class="btn" @click="startCreate">{{ $t("commissions.add") }}</button>
    </div>
    <div v-if="flash" class="flash" :class="flash.kind">{{ flash.text }}</div>

    <div v-if="showForm" class="panel">
      <form class="stack" @submit.prevent="save">
        <div class="form-row">
          <div class="field">
            <label>{{ $t("payments.brand") }}</label>
            <select v-model="form.brand" required>
              <option v-for="b in brands" :key="b.id" :value="b.id">{{ b.name }}</option>
            </select>
          </div>
          <div class="field">
            <label>{{ $t("commissions.orderRef") }}</label>
            <input v-model="form.order_ref" required />
          </div>
        </div>
        <div class="form-row">
          <div class="field">
            <label>{{ $t("commissions.gross") }}</label>
            <input v-model="form.gross" type="number" step="0.01" min="0.01" required />
          </div>
          <div class="field">
            <label>{{ $t("payments.currency") }}</label>
            <select v-model="form.currency">
              <option value="SYP">SYP</option>
              <option value="USD">USD</option>
            </select>
          </div>
        </div>
        <div class="field">
          <label>{{ $t("commissions.rate") }}</label>
          <input v-model="form.rate" type="number" step="0.01" min="0" max="100" />
          <p class="hint">{{ $t("commissions.rateHint") }}</p>
        </div>
        <div class="form-actions">
          <button class="btn" type="submit" :disabled="saving">{{ $t("commissions.save") }}</button>
          <button class="btn ghost" type="button" @click="showForm = false">{{ $t("commissions.cancel") }}</button>
        </div>
      </form>
    </div>

    <div class="panel">
      <p v-if="pending" class="loading">{{ $t("common.loading") }}</p>
      <p v-else-if="!entries.length" class="empty">{{ $t("commissions.empty") }}</p>
      <div v-else class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>{{ $t("payments.brand") }}</th>
              <th>{{ $t("commissions.orderRef") }}</th>
              <th>{{ $t("commissions.gross") }}</th>
              <th>{{ $t("commissions.rate") }}</th>
              <th>{{ $t("commissions.commission") }}</th>
              <th>{{ $t("commissions.net") }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="c in entries" :key="c.id">
              <td>{{ c.brand_name }}</td>
              <td>{{ c.order_ref }}</td>
              <td>{{ c.gross }} {{ c.currency }}</td>
              <td>{{ c.rate }}</td>
              <td>{{ c.commission }} {{ c.currency }}</td>
              <td>{{ c.net }} {{ c.currency }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </AppShell>
</template>

<script setup lang="ts">
const { request } = useApi();
const { t } = useI18n();

const entries = ref<any[]>([]);
const brands = ref<any[]>([]);
const pending = ref(true);
const saving = ref(false);
const showForm = ref(false);
const flash = ref<{ kind: string; text: string } | null>(null);

const form = reactive({
  brand: null as number | null,
  order_ref: "",
  gross: "",
  currency: "SYP",
  rate: "" as string,
});

async function load() {
  const data = await request("/commissions");
  entries.value = data.results;
  pending.value = false;
}

async function loadBrands() {
  const data = await request("/brands");
  brands.value = data.results;
}

function startCreate() {
  Object.assign(form, { brand: brands.value[0]?.id ?? null, order_ref: "", gross: "", currency: "SYP", rate: "" });
  showForm.value = true;
}

async function save() {
  saving.value = true;
  flash.value = null;
  try {
    const payload: any = { ...form };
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

onMounted(async () => {
  await loadBrands();
  await load();
});
</script>
