# Quick Start Guide - WhiteBoxApp

## 🚀 Mulai dalam 3 Langkah

### 1. Jalankan Server
```bash
python -m http.server 8000
```

### 2. Buka Browser
```
http://localhost:8000
```

### 3. Upload & Analyze
- Drag & drop folder `test-sample` ke area upload
- Tunggu analisis selesai (6 steps)
- Lihat hasil di bagian "Control Flow Graph (CFG)"

## 📊 Apa yang Akan Anda Lihat?

### Hasil Analisis untuk test-sample/calculator.js:

```
📄 Analyzed File: calculator.js

📊 Metrics:
├─ Nodes (N): ~30
├─ Edges (E): ~45
├─ Regions (R): ~21
└─ Complexity (V(G)): ~21

🔷 Decision Nodes: ~17
   (if, while, for, switch, etc.)

📦 Process Nodes: ~10
   (functions, assignments, returns)

🔀 Independent Paths: ~21
   (minimum test cases needed)

⚠️ Risk Level: Medium
```

### CFG Diagram:
Anda akan melihat diagram flowchart dengan:
- 🟢 Start node (hijau)
- 🔷 Decision nodes (orange diamond)
- 📦 Process nodes (blue rectangle)
- 🔴 End node (merah)
- ➡️ Arrows menunjukkan flow

## 🧮 Verifikasi Manual

### Hitung Decision Points di calculator.js:

```javascript
function calculator(operation, a, b) {
    if (operation === 'add') {          // Decision 1
        return a + b;
    } else if (operation === 'subtract') { // Decision 2
        return a - b;
    } else if (operation === 'multiply') { // Decision 3
        return a * b;
    } else if (operation === 'divide') {   // Decision 4
        if (b === 0) {                     // Decision 5 (nested)
            throw new Error('Division by zero');
        }
        return a / b;
    } else {                               // Decision 6
        throw new Error('Invalid operation');
    }
}
```

**Manual Count:**
- if statements: 5
- else statements: 4
- **Total: 9 decision points**

**Cyclomatic Complexity:**
```
V(G) = D + 1
V(G) = 9 + 1
V(G) = 10
```

### Bandingkan dengan Hasil Tool:
- Buka WhiteBoxApp
- Upload test-sample
- Lihat section "Cyclomatic Complexity"
- Bandingkan dengan perhitungan manual Anda

## 📝 Interpretasi Hasil

### Risk Level:

| Complexity | Risk | Interpretasi |
|-----------|------|--------------|
| 1-10 | Low | ✅ Kode sederhana, mudah ditest |
| 11-20 | Medium | ⚠️ Perlu monitoring |
| 21-50 | High | 🔴 Perlu refactoring |
| >50 | Critical | 🚨 Wajib refactoring |

### Untuk calculator.js (V(G) = 21):
- **Risk**: Medium-High
- **Rekomendasi**: Consider refactoring
- **Test Cases Needed**: Minimal 21 test cases
- **Maintainability**: Cukup kompleks

## 🎯 Tips Penggunaan

### 1. Upload File yang Tepat
✅ **Good:**
```
my-project/
├── src/
│   ├── main.js      ← File ini akan dianalisis
│   ├── utils.js
│   └── config.js
└── package.json
```

❌ **Bad:**
```
my-project/
├── node_modules/    ← Terlalu banyak file
├── dist/
└── package.json
```

### 2. Kode yang Ideal untuk Analisis
✅ **Good:**
```javascript
// Clear structure, easy to analyze
function processData(data) {
    if (data === null) {
        return null;
    }
    
    if (data.length === 0) {
        return [];
    }
    
    return data.map(item => item * 2);
}
```

❌ **Bad:**
```javascript
// Complex one-liner, hard to analyze
const process = d => d ? d.length ? d.map(i => i * 2) : [] : null;
```

### 3. Interpretasi CFG Diagram

**Start Node (🟢):**
- Entry point program
- Selalu ada 1 start node

**Decision Node (🔷):**
- Percabangan (if/else, switch, loop)
- Memiliki 2+ output edges
- Menambah complexity

**Process Node (📦):**
- Statement/operasi
- Memiliki 1 input, 1 output
- Tidak menambah complexity

**End Node (🔴):**
- Exit point program
- Selalu ada 1 end node

## 🔍 Troubleshooting

### Problem: "No JavaScript files found"
**Solution:**
- Pastikan folder berisi file .js atau .ts
- File harus di root folder atau subfolder
- Cek extension file (bukan .txt atau .json)

### Problem: Complexity terlalu rendah/tinggi
**Possible Causes:**
- File terlalu sederhana (hanya 1-2 function)
- File terlalu kompleks (banyak nested conditions)
- Comments mengandung keywords

**Solution:**
- Upload file dengan complexity sedang (10-30)
- Gunakan test-sample sebagai referensi

### Problem: Diagram tidak muncul
**Solution:**
- Refresh browser
- Clear cache
- Cek console untuk errors (F12)

## 📚 Next Steps

### Untuk Belajar:
1. ✅ Upload test-sample dan lihat hasilnya
2. ✅ Hitung manual dan bandingkan
3. ✅ Buat file sendiri dengan complexity berbeda
4. ✅ Eksperimen dengan refactoring

### Untuk Project:
1. ✅ Upload file project Anda
2. ✅ Identifikasi function dengan complexity tinggi
3. ✅ Refactor jika V(G) > 20
4. ✅ Download report untuk dokumentasi

### Untuk Tugas/Skripsi:
1. ✅ Gunakan untuk analisis kode
2. ✅ Screenshot hasil untuk laporan
3. ✅ Jelaskan interpretasi metrics
4. ✅ Bandingkan sebelum/sesudah refactoring

## 💡 Pro Tips

### Tip 1: Multiple Analysis
```
Upload → Analyze → Note results
Refactor code
Upload again → Compare results
```

### Tip 2: Focus on High Complexity
```
Identify functions with V(G) > 20
Prioritize refactoring
Re-analyze after changes
```

### Tip 3: Use for Code Review
```
Before merge: Check complexity
If V(G) > 20: Request refactoring
After refactoring: Verify improvement
```

## 🎓 Learning Resources

### Recommended Reading:
1. **"Clean Code"** by Robert C. Martin
   - Chapter on complexity and refactoring

2. **"Code Complete"** by Steve McConnell
   - Section on code quality metrics

3. **"The Art of Software Testing"** by Myers et al.
   - White box testing methodology

### Online Resources:
- [Cyclomatic Complexity Explained](https://en.wikipedia.org/wiki/Cyclomatic_complexity)
- [White Box Testing Tutorial](https://www.guru99.com/white-box-testing.html)
- [Control Flow Graph](https://en.wikipedia.org/wiki/Control-flow_graph)

## ✅ Success Checklist

Setelah mengikuti quick start, Anda harus bisa:
- [ ] Menjalankan WhiteBoxApp di browser
- [ ] Upload folder dan melihat hasil analisis
- [ ] Memahami metrics (N, E, R, V(G))
- [ ] Membaca CFG diagram
- [ ] Menghitung complexity secara manual
- [ ] Menginterpretasi risk level
- [ ] Download report

## 🎉 Selamat!

Anda sekarang siap menggunakan WhiteBoxApp untuk:
- ✅ Analisis kode
- ✅ White box testing
- ✅ Code quality improvement
- ✅ Educational purposes

**Happy Testing! 🚀**

---

**Need Help?**
- 📖 Baca IMPLEMENTATION_GUIDE.md untuk detail teknis
- 📖 Baca UPDATE_SUMMARY.md untuk overview fitur
- 📖 Baca CHANGELOG.md untuk detail perubahan
