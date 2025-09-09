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
import {
  uploadPrioritiesExcel,
  checkPriorities,
} from "@/common/api/priorities.js";

import baseButton from "@/components/ui/baseButton.vue";

const fileInput = ref(null);
const selectedFile = ref(null);

const triggerInput = () => {
  fileInput.value?.click();
};

const startUpload = async () => {
  const file = event.target.files[0];
  if (!file) {
    console.log("No file");
    return;
  }
  selectedFile.value = file;

  try {
    await uploadPrioritiesExcel(selectedFile.value);
  } finally {
    setTimeout(() => {
      checkPriorities();
    }, "6000");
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
