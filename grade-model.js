// grade-model.js

// Import fungsi Firestore modular
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
  getFirestore
} from "firebase/firestore";

// Import app dari firebase-config
import { app } from "./firebase-config.js";

// Initialize Firestore
const db = getFirestore(app);

// Referensi koleksi "mahasiswa"
const mahasiswaRef = collection(db, "mahasiswa");

// 🔹 Ambil semua data mahasiswa
export async function getAllData() {
  try {
    const snapshot = await getDocs(mahasiswaRef);
    const data = snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data()
    }));
    console.log("✅ Data berhasil diambil:", data);
    return data;
  } catch (error) {
    console.error("❌ Gagal mengambil data:", error);
    return [];
  }
}

// 🔹 Tambahkan data baru ke Firestore
export async function addData(mahasiswa) {
  try {
    await addDoc(mahasiswaRef, mahasiswa);
    console.log("✅ Data berhasil ditambahkan:", mahasiswa);
  } catch (error) {
    console.error("❌ Gagal menambah data:", error);
  }
}

// 🔹 Hapus data berdasarkan ID
export async function deleteData(id) {
  try {
    const docRef = doc(db, "mahasiswa", id);
    await deleteDoc(docRef);
    console.log(`🗑️ Data dengan ID ${id} berhasil dihapus`);
  } catch (error) {
    console.error("❌ Gagal menghapus data:", error);
  }
}

// 🔹 Perbarui data mahasiswa
export async function updateData(id, dataBaru) {
  try {
    const docRef = doc(db, "mahasiswa", id);
    await updateDoc(docRef, dataBaru);
    console.log(`🔄 Data dengan ID ${id} berhasil diperbarui`);
  } catch (error) {
    console.error("❌ Gagal memperbarui data:", error);
  }
}