// const express = require('express')
import express from "express";

const app = express();
const port = 3000;

// Set template engine & folder views
app.set("view engine", "hbs");
app.set("views", "src/views");

// Middleware untuk file statis (CSS, JS, gambar)
app.use("/asset", express.static("src/asset"));

// Data identitas
const identitas = {
  nama: "Muhammad Shaum Al Piero",
  title: "Fullstack Developer",
  email: "alpieromuhammad@gmail.com",
  telepon: "+62 823-9638-9698",
  lokasi: ["Makassar", "Indonesia"],
  bio: "Saya adalah lulusan S1 Teknik Informatika dengan minat di bidang web development, dan sekarang saya sedang menambah ilmu dan juga pengalaman pada bootcamp dumbways.",
  pendidikan: [
    {
      jenjang: "S1 Teknik Informatika",
      sekolah: "Universitas Muslim Indonesia",
      tahun: "2019 - 2024",
    },
    { jenjang: "SMK Negeri 4 Kendari", tahun: "2016 - 2019" },
    { jenjang: "SMP Negeri 20 Kendari", tahun: "2013 - 2016" },
    { jenjang: "SD Negeri 12 Poasia", tahun: "2007 - 2013" },
  ],
  skills: ["HTML", "CSS", "PHP", "Bootstrap"],
};

// Routing ke halaman utama
app.get("/", (req, res) => {
  res.render("index", { identitas });
});

// Jalankan server
app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});