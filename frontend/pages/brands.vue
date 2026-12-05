<template>
  <AppShell>
    <div class="page-head">
      <h2>{{ $t("brands.title") }}</h2>
      <button class="btn" @click="startCreate">{{ $t("brands.add") }}</button>
    </div>
    <div v-if="flash" class="flash" :class="flash.kind">{{ flash.text }}</div>

    <div v-if="showForm" class="panel">
      <form class="stack" @submit.prevent="save">
        <div class="form-row">
          <div class="field">
            <label>{{ $t("brands.name") }}</label>
            <input v-model="form.name" required />
          </div>
          <div class="field">
            <label>{{ $t("brands.rate") }}</label>
            <input v-model="form.commission_rate" type="number" step="0.01" min="0" max="100" required />
          </div>
        </div>
        <div class="form-row">
          <div class="field">
            <label>{{ $t("brands.email") }}</label>
            <input v-model="form.contact_email" type="email" />
          </div>
          <div class="field">
            <label>{{ $t("brands.phone") }}</label>
            <input v-model="form.contact_phone" />
          </div>
        </div>
        <div class="field">
          <label>{{ $t("brands.status") }}</label>
          <select v-model="form.status">
            <option value="active">{{ $t("brands.active") }}</option>
            <option value="suspended">{{ $t("brands.suspended") }}</option>
          </select>
        </div>
        <div class="form-actions">
          <button class="btn" type="submit" :disabled="saving">{{ $t("brands.save") }}</button>
          <button class="btn ghost" type="button" @click="showForm = false">{{ $t("brands.cancel") }}</button>
        </div>
      </form>
    </div>

    <div class="panel">
      <div class="toolbar">
        <input v-model="search" :placeholder="$t('brands.search')" />
        <select v-model="statusFilter">
          <option value="">{{ $t("payments.allStatuses") }}</option>
          <option value="active">{{ $t("brands.active") }}</option>
          <option value="suspended">{{ $t("brands.suspended") }}</option>
        </select>
      </div>
      <p v-if="pending" class="loading">{{ $t("common.loading") }}</p>
      <p v-else-if="!brands.length" class="empty">{{ $t("dashboard.empty") }}</p>
      <div v-else class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>{{ $t("brands.name") }}</th>
              <th>{{ $t("brands.email") }}</th>
              <th>{{ $t("brands.phone") }}</th>
              <th>{{ $t("brands.rate") }}</th>
              <th>{{ $t("brands.status") }}</th>
              <th>{{ $t("brands.actions") }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="b in brands" :key="b.id">
              <td>{{ b.name }}</td>
              <td>{{ b.contact_email }}</td>
              <td>{{ b.contact_phone }}</td>
              <td>{{ b.commission_rate }}</td>
              <td><span class="badge" :class="b.status">{{ $t(`brands.${b.status}`) }}</span></td>
              <td><button class="btn small ghost" @click="startEdit(b)">{{ $t("brands.edit") }}</button></td>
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

const brands = ref<any[]>([]);
const pending = ref(true);
const saving = ref(false);
const showForm = ref(false);
const editingId = ref<number | null>(null);
const search = ref("");
const statusFilter = ref("");
const flash = ref<{ kind: string; text: string } | null>(null);

const form = reactive({
  name: "",
  contact_email: "",
  contact_phone: "",
  status: "active",
  commission_rate: "10.00",
});

let searchTimer: ReturnType<typeof setTimeout> | undefined;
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

function startEdit(b: any) {
  editingId.value = b.id;
  Object.assign(form, {
    name: b.name, contact_email: b.contact_email, contact_phone: b.contact_phone,
    status: b.status, commission_rate: b.commission_rate,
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

onMounted(load);
</script>
