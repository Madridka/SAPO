import api from "@/common/composables/axios";

export async function checkPriorities() {
  try {
    const res = await api.get("/priorities/check");
    return res.data;
  } catch (err) {
    const server = err?.response?.data || err.message;
    console.error("checkPriorities error:", server);
    throw server;
  }
}

export async function uploadPrioritiesExcel(file) {
  const form = new FormData();
  form.append("file", file);

  try {
    const res = await api.post("/priorities/upload", form);
    return res.data;
  } catch (err) {
    console.error("uploadPrioritiesExcel error:", err.data);
  }
}
