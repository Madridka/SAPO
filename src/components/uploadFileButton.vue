<template>
  <div>
    <input
      ref="fileInput"
      type="file"
      class="input-hidden"
      :accept="accept"
      @change="handleFile"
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

<script>
import baseButton from "@/components/ui/baseButton.vue";

export default {
  name: "uploadFileInput",
  components: {
    baseButton,
  },
  props: {
    accept: String,
  },
  emits: ["update:modelValue"],
  methods: {
    triggerInput() {
      this.$refs.fileInput.click();
    },
    handleFile(e) {
      const file = e.target.files[0];
      if (file) {
        this.$emit("update:modelValue", file);
      }
    },
  },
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
