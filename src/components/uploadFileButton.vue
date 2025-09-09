<template>
  <div>
    <input
      ref="fileInput"
      type="file"
      class="input-hidden"
      accept=".xlsx,.xls"
      @change="startUpload"
    />
    <baseButton
      class="button-upload"
      label="Загрузить"
      purpose="primary-light"
      size="medium"
      icon="import"
      iconPosition="left"
      @click.prevent="triggerInput"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";
import { uploadPrioritiesExcel } from "@/common/api/priorities.js";

import baseButton from "@/components/ui/baseButton.vue";

const fileInput = ref(null);
const selectedFile = ref(null);
const loading = ref(false);
const progress = ref(0);
const result = ref(null);
const error = ref(null);

const triggerInput = () => {
  fileInput.value?.click();
};

const startUpload = async () => {
  const file = event.target.files[0];
  if (!file) {
    error.value = "No file selected";
    return;
  }
  selectedFile.value = file;

  loading.value = true;
  progress.value = 0;
  error.value = null;
  result.value = null;

  try {
    const data = await uploadPrioritiesExcel(selectedFile.value, function (p) {
      progress.value = p;
    });
    result.value = JSON.stringify(data, null, 2);
  } catch (err) {
    try {
      error.value =
        typeof err === "string" ? err : JSON.stringify(err, null, 2);
    } catch {
      error.value = String(err);
    }
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.input-hidden {
  display: none;
}

.button-upload {
  padding: 12px 20px;
  min-height: 55px;
}
</style>
