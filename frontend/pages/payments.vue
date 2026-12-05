<template>
  <AppShell>
    <div class="page-head">
      <h2>{{ $t("payments.title") }}</h2>
      <button class="btn" @click="startCreate">{{ $t("payments.add") }}</button>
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
            <label>{{ $t("payments.period") }}</label>
            <input v-model="form.period" placeholder="2026-12" required pattern="\d{4}-(0[1-9]|1[0-2])" />
          </div>
        </div>
        <div class="form-row">
          <div class="field">
            <label>{{ $t("payments.amount") }}</label>
            <input v-model="form.amount" type="number" step="0.01" min="0.01" required />
          </div>
          <div class="field">
            <label>{{ $t("payments.currency") }}</label>
            <select v-model="form.currency">
              <option value="SYP">SYP</option>
              <option value="USD">USD</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="field">
            <label>{{ $t("payments.method") }}</label>
            <select v-model="form.method">
              <option value="cash">{{ $t("payments.cash") }}</option>
              <option value="bank">{{ $t("payments.bank") }}</option>
              <option value="sham_cash">{{ $t("payments.shamCash") }}</option>
              <option value="stripe">{{ $t("payments.stripe") }}</option>
            </select>
          </div>
          <div class="field">
            <label>{{ $t("payments.status") }}</label>
            <select v-model="form.status">
              <option value="pending">{{ $t("payments.pending") }}</option>
              <option value="paid">{{ $t("payments.paid") }}</option>
              <option value="failed">{{ $t("payments.failed") }}</option>
            </select>
          </div>
        </div>
        <div class="field">
          <label>{{ $t("payments.note") }}</label>
          <input v-model="form.note" />
        </div>
        <div class="form-actions">
          <button class="btn" type="submit" :disabled="saving">{{ $t("payments.save") }}</button>
          <button class="btn ghost" type="button" @click="showForm = false">{{ $t("payments.cancel") }}</button>
        </div>
      </form>
    </div>

    <div class="panel">
      <div class="toolbar">
        <select v-model="brandFilter">
          <option value="">{{ $t("payments.brand") }}: —</option>
          <option v-for="b in brands" :key="b.id" :value="String(b.id)">{{ b.name }}</option>
        </select>
        <select v-model="statusFilter">
          <option value="">{{ $t("payments.allStatuses") }}</option>
          <option value="pending">{{ $t("payments.pending") }}</option>
          <option value="paid">{{ $t("payments.paid") }}</option>
          <option value="failed">{{ $t("payments.failed") }}</option>
        </select>
      </div>
      <p v-if="pending" class="loading">{{ $t("common.loading") }}</p>
      <p v-else-if="!payments.length" class="empty">{{ $t("payments.empty") }}</p>
      <div v-else class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>{{ $t("payments.brand") }}</th>
              <th>{{ $t("payments.amount") }}</th>
              <th>{{ $t("payments.period") }}</th>
              <th>{{ $t("payments.method") }}</th>
              <th>{{ $t("payments.status") }}</th>
              <th>{{ $t("payments.note") }}</th>
              <th>{{ $t("brands.actions") }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in payments" :key="p.id">
              <td>{{ p.brand_name }}</td>
              <td>{{ p.amount }} {{ p.currency }}</td>
              <td>{{ p.period }}</td>
              <td>{{ methodLabel(p.method) }}</td>
              <td><span class="badge" :class="p.status">{{ $t(`payments.${p.status}`) }}</span></td>
              <td class="muted">{{ p.note }}</td>
              <td>
                <button
                  v-if="p.status === 'pending'"
                  class="btn small"
                  @click="markPaid(p)"
                >{{ $t("payments.markPaid") }}</button>
              </td>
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

const payments = ref<any[]>([]);
const brands = ref<any[]>([]);
const pending = ref(true);
const saving = ref(false);
const showForm = ref(false);
const brandFilter = ref("");
const statusFilter = ref("");
const flash = ref<{ kind: string; text: string } | null>(null);

const form = reactive({
  brand: null as number | null,
  amount: "",
  currency: "SYP",
  period: new Date().toISOString().slice(0, 7),
  method: "cash",
  status: "pending",
  note: "",
});

watch([brandFilter, statusFilter], load);

function methodLabel(m: string) {
  const map: Record<string, string> = { cash: "payments.cash", bank: "payments.bank", sham_cash: "payments.shamCash", stripe: "payments.stripe" };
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

async function loadBrands() {
  const data = await request("/brands");
  brands.value = data.results;
}

function startCreate() {
  Object.assign(form, {
    brand: brands.value[0]?.id ?? null,
    amount: "",
    currency: "SYP",
    period: new Date().toISOString().slice(0, 7),
    method: "cash",
    status: "pending",
    note: "",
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

async function markPaid(p: any) {
  try {
    await request(`/payments/${p.id}`, {
      method: "PATCH",
      body: JSON.stringify({ status: "paid", paid_at: new Date().toISOString() }),
    });
    flash.value = { kind: "ok", text: t("payments.updated") };
    await load();
  } catch {
    flash.value = { kind: "err", text: t("payments.error") };
  }
}

onMounted(async () => {
  await loadBrands();
  await load();
});
</script>
