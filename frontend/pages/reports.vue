<template>
  <AppShell>
    <div class="page-head">
      <h2>{{ $t("reports.title") }}</h2>
    </div>
    <p class="muted">{{ $t("reports.hint") }}</p>
    <div class="cards">
      <div class="stat-card report-card">
        <h3>{{ $t("nav.payments") }}</h3>
        <button class="btn" :disabled="downloading" @click="downloadReport('/reports/payments.csv', 'payments.csv')">
          {{ downloading ? $t("reports.downloading") : $t("reports.paymentsCsv") }}
        </button>
      </div>
      <div class="stat-card report-card">
        <h3>{{ $t("nav.commissions") }}</h3>
        <button class="btn" :disabled="downloading" @click="downloadReport('/reports/commissions.csv', 'commissions.csv')">
          {{ downloading ? $t("reports.downloading") : $t("reports.commissionsCsv") }}
        </button>
      </div>
    </div>
    <div v-if="error" class="flash err">{{ $t("common.loadError") }}</div>
  </AppShell>
</template>

<script setup lang="ts">
const { download } = useApi();
const downloading = ref(false);
const error = ref(false);

async function downloadReport(path: string, filename: string) {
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
</script>
