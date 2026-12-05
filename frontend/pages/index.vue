<template>
  <AppShell>
    <div class="page-head">
      <h2>{{ $t("dashboard.title") }}</h2>
    </div>
    <p v-if="pending" class="loading">{{ $t("common.loading") }}</p>
    <p v-else-if="failed" class="flash err">{{ $t("common.loadError") }}</p>
    <template v-else-if="data">
      <div class="cards">
        <div class="stat-card">
          <h3>{{ $t("dashboard.collected") }}</h3>
          <p v-for="c in currencies" :key="c" class="amount">
            {{ data.totals.collected[c] }}<span class="currency">{{ c }}</span>
          </p>
        </div>
        <div class="stat-card">
          <h3>{{ $t("dashboard.outstanding") }}</h3>
          <p v-for="c in currencies" :key="c" class="amount">
            {{ data.totals.outstanding[c] }}<span class="currency">{{ c }}</span>
          </p>
        </div>
        <div class="stat-card">
          <h3>{{ $t("dashboard.commissionsMonth") }}</h3>
          <p v-for="c in currencies" :key="c" class="amount">
            {{ data.totals.commissions_this_month[c] }}<span class="currency">{{ c }}</span>
          </p>
        </div>
      </div>

      <div class="panel">
        <h3>{{ $t("dashboard.monthly") }}</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{{ $t("dashboard.month") }}</th>
                <th v-for="c in currencies" :key="`col-${c}`">{{ $t("dashboard.collected") }} ({{ c }})</th>
                <th v-for="c in currencies" :key="`com-${c}`">{{ $t("dashboard.commissions") }} ({{ c }})</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in data.monthly" :key="row.month">
                <td>{{ row.month }}</td>
                <td v-for="c in currencies" :key="`col-${c}`">{{ row.collected[c] }}</td>
                <td v-for="c in currencies" :key="`com-${c}`">{{ row.commissions[c] }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="panel">
        <h3>{{ $t("dashboard.brandBalances") }}</h3>
        <p v-if="!data.brands.length" class="empty">{{ $t("dashboard.empty") }}</p>
        <div v-else class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{{ $t("brands.name") }}</th>
                <th>{{ $t("brands.status") }}</th>
                <th>{{ $t("brands.rate") }}</th>
                <th>{{ $t("dashboard.paidTotal") }}</th>
                <th>{{ $t("dashboard.pendingTotal") }}</th>
                <th>{{ $t("dashboard.commissionTotal") }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="b in data.brands" :key="b.id">
                <td>{{ b.name }}</td>
                <td><span class="badge" :class="b.status">{{ $t(`brands.${b.status}`) }}</span></td>
                <td>{{ b.commission_rate }}</td>
                <td>{{ moneyLine(b.paid_total) }}</td>
                <td>{{ moneyLine(b.pending_total) }}</td>
                <td>{{ moneyLine(b.commission_total) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </template>
  </AppShell>
</template>

<script setup lang="ts">
const { request } = useApi();

const currencies = ["SYP", "USD"];
const data = ref<any>(null);
const pending = ref(true);
const failed = ref(false);

function moneyLine(totals: Record<string, string>) {
  return currencies.map((c) => `${totals[c]} ${c}`).join(" · ");
}

onMounted(async () => {
  try {
    data.value = await request("/dashboard/");
  } catch {
    failed.value = true;
  } finally {
    pending.value = false;
  }
});
</script>
