<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { handleLine, listMethods } from "../../../src/mcp/server";

/** Runs the real library in the browser, so the output on this site cannot drift from the code. */
const props = defineProps<{ method?: string; args?: unknown[] }>();

/** Methods that need an object from another call; the reference pages show them in code. */
const NEEDS_INPUT = new Set([
  "education.attempts",
  "education.members",
  "intranet.leases",
  "intranet.messages",
  "intranet.notices",
  "intranet.details",
  "intranet.houseIntranet",
  "intranet.demoBundle",
  "places.room",
]);
const DEFAULT_ARGS: Record<string, unknown[]> = {
  "education.course": [0],
  "education.courses": [3],
  "education.organisations": [2],
  "education.lessons": ["course-1", 2],
  "education.quiz": ["lesson-1"],
  "places.kindLabel": ["rehearsal_room"],
  "places.roleLabel": ["owner"],
  "places.rooms": ["rehearsal_association", 2],
  "intranet.houseRooms": ["place-1"],
};

const methods = Object.entries(listMethods())
  .flatMap(([module, names]) => names.map((name) => `${module}.${name}`))
  .filter((name) => !NEEDS_INPUT.has(name));

const method = ref(props.method ?? "gig.show");
const locale = ref("en");
const seed = ref(42);

const args = computed(() =>
  method.value === props.method && props.args ? props.args : (DEFAULT_ARGS[method.value] ?? []),
);

const call = computed(() => {
  const list = args.value.map((a) => JSON.stringify(a)).join(", ");
  return `createRockstarFaker({ locale: "${locale.value}", seed: ${seed.value} }).${method.value}(${list})`;
});

const output = computed(() => {
  const response = handleLine(
    JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: {
        name: "generate",
        arguments: { method: method.value, args: args.value, seed: seed.value, locale: locale.value },
      },
    }),
  );
  const result = response?.result as { content: { text: string }[] } | undefined;
  return result?.content[0]?.text ?? response?.error?.message ?? "";
});

watch(seed, (value) => {
  if (!Number.isInteger(value)) seed.value = 42;
});
</script>

<template>
  <div class="try">
    <div class="try__controls">
      <label v-if="!props.method">
        Method
        <select v-model="method">
          <option v-for="name in methods" :key="name">{{ name }}</option>
        </select>
      </label>
      <label>
        Locale
        <select v-model="locale">
          <option value="en">en</option>
          <option value="da">da</option>
          <option value="sv">sv</option>
        </select>
      </label>
      <label>
        Seed
        <input v-model.number="seed" type="number" />
      </label>
      <button type="button" @click="seed += 1">Next seed</button>
    </div>
    <code class="try__call">{{ call }}</code>
    <pre class="try__output" tabindex="0">{{ output }}</pre>
  </div>
</template>

<style scoped>
.try {
  margin: 16px 0 24px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 4px 4px 0 rgba(27, 26, 46, 0.14);
}
.try__controls {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  gap: 12px;
  padding: 12px 16px;
  background: #1b1a2e;
  color: #fff;
}
.try__controls label {
  display: flex;
  flex-direction: column;
  font-size: 12px;
  color: #d5d4e0;
}
.try__controls select,
.try__controls input {
  min-height: 36px;
  padding: 4px 8px;
  border: 1px solid #34334f;
  border-radius: 5px;
  background: #2b2a45;
  color: #fff;
}
.try__controls input {
  width: 100px;
}
.try__controls button {
  min-height: 36px;
  padding: 4px 16px;
  border-radius: 8px;
  background: #dc3545;
  color: #fff;
  font-weight: 600;
}
.try__call {
  display: block;
  padding: 8px 16px;
  border-radius: 0;
  font-size: 12px;
  overflow-wrap: anywhere;
}
.try__output {
  margin: 0;
  max-height: 340px;
  overflow: auto;
  padding: 16px;
  background: var(--vp-c-bg-soft);
  font: 13px/1.5 var(--vp-font-family-mono);
  white-space: pre-wrap;
}
</style>
