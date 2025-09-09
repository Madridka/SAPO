import api from "@/common/composables/axios";

export async function uploadPrioritiesExcel(file) {
  const form = new FormData();
  form.append("file", file); 

  try {
    const res = await api.post("/priorities/upload", form);
    return res.data;
  } catch (err) {
    var server = err?.response?.data || err.message;
    console.error("uploadPrioritiesExcel error:", server);
    throw server;
  }
}