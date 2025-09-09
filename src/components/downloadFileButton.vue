<template>
  <div>
    <baseButton
      class="button-download"
      label="Выгрузить"
      purpose="primary"
      size="large"
      icon="export"
      iconPosition="left"
      @click.prevent="downloadFile"
    />
  </div>
</template>

<script>
import baseButton from "@/components/ui/baseButton.vue";
import logo from "@/assets/images/logo.png";
export default {
  name: "downloadFileButton",
  components: {
    baseButton,
  },
  methods: {
    downloadFile() {
      const link = document.createElement("a");
      link.href = logo;
      link.download = "logo.png";
      link.click();
    },
  },
};
</script>

<style scoped>
.button-download {
  padding: 12px 20px;
  min-height: 55px;
}
</style>
