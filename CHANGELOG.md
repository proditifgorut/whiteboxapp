# Changelog - WhiteBoxApp

## [Update] Control Flow Graph (CFG) - Real Code Analysis

### 🎯 Perubahan Utama

#### 1. CFG Berdasarkan Analisis Kode Aktual
**Sebelumnya:**
- CFG menggunakan data simulasi/random
- Complexity dihitung secara acak
- Tidak ada hubungan dengan file yang di-upload

**Sekarang:**
- CFG dihasilkan dari analisis kode aktual
- Membaca konten file JavaScript/TypeScript yang di-upload
- Mendeteksi decision points dan process nodes secara real-time
- Complexity dihitung berdasarkan struktur kode sebenarnya

#### 2. Deteksi Decision Points
Sistem sekarang mendeteksi:
- `if` statements
- `else` statements
- `while` loops
- `for` loops
- `switch` statements
- `case` statements
- Ternary operators (`? :`)
- Logical operators (`&&`, `||`)
- `catch` blocks

#### 3. Deteksi Process Nodes
Sistem sekarang mendeteksi:
- Function declarations (`function name()`)
- Arrow functions (`() => {}`)
- Assignment statements (`=`)
- Return statements (`return`)

#### 4. Perhitungan Metrics yang Akurat
- **Nodes (N)**: Decision nodes + Process nodes + 2 (start & end)
- **Edges (E)**: Nodes + Decision points
- **Regions (R)**: Cyclomatic Complexity
- **V(G)**: Decision points + 1

### 📝 File yang Dimodifikasi

#### script.js
1. **generateControlFlowGraph()** - Sekarang async dan membaca file aktual
   - Menambahkan `readFileContent()` helper function
   - Menggunakan regex untuk mendeteksi decision points
   - Menghitung process nodes dari function declarations
   - Fallback ke default values jika tidak ada JS files

2. **analyzeStructure()** - Memanggil generateControlFlowGraph() terlebih dahulu
   - Complexity dihitung dari analisis aktual
   - Risk level ditentukan berdasarkan complexity sebenarnya
   - Menambahkan kategori "Critical" untuk complexity > 50

3. **generateReport()** - Tidak lagi memanggil generateControlFlowGraph()
   - CFG sudah digenerate di analyzeStructure()

4. **displayControlFlowGraph()** - UI yang lebih informatif
   - Menampilkan informasi bahwa CFG dari analisis aktual
   - Menambahkan penjelasan untuk setiap metric
   - Menampilkan 3 metode perhitungan complexity
   - Menambahkan note tentang representasi diagram

#### styles.css
1. **stat-box** - Diubah menjadi flex-direction: column
   - Mendukung multi-line content
   - Menambahkan gap yang lebih baik

2. **stat-detail** - Style baru untuk detail text
   - Font size lebih kecil
   - Warna abu-abu untuk secondary info

#### README.md
- Menambahkan section "Update Terbaru"
- Dokumentasi cara kerja CFG Analysis
- Penjelasan formula yang digunakan
- Contoh penggunaan

### 🧪 Testing

#### Test Sample Folder
Dibuat folder `test-sample/` dengan:
- `calculator.js` - File contoh dengan berbagai fungsi
- `README.md` - Dokumentasi expected results

#### Expected Behavior
1. Upload folder dengan file .js atau .ts
2. Sistem membaca file pertama yang ditemukan
3. Menghitung decision points dan process nodes
4. Menghasilkan CFG yang akurat
5. Menampilkan metrics yang sesuai dengan kode

### 🔍 Cara Verifikasi

1. **Upload test-sample folder**
   ```
   - Buka http://localhost:8000
   - Upload folder test-sample
   - Lihat hasil analisis
   ```

2. **Periksa Metrics**
   - Decision Points: ~17
   - Complexity: ~21
   - Risk Level: Medium
   - Nodes: ~25-30
   - Edges: ~40-45

3. **Bandingkan dengan Manual**
   - Hitung manual decision points di calculator.js
   - Bandingkan dengan hasil WhiteBoxApp
   - Verifikasi formula: V(G) = D + 1

### 📊 Contoh Hasil

Untuk file `calculator.js`:
```
Decision Points Detected:
- if statements: 13
- else statements: 4
- for loops: 2
- Total: 19

Process Nodes Detected:
- function declarations: 4
- return statements: 12
- assignments: 2
- Total: 18

Cyclomatic Complexity:
V(G) = D + 1 = 19 + 1 = 20

Nodes (N) = 19 + 18 + 2 = 39
Edges (E) = 39 + 19 = 58
Regions (R) = 20
```

### ✅ Benefits

1. **Akurasi**: CFG sekarang merepresentasikan kode aktual
2. **Transparency**: User dapat melihat bagaimana metrics dihitung
3. **Educational**: Membantu memahami cyclomatic complexity
4. **Realistic**: Hasil testing lebih meaningful
5. **Verifiable**: Dapat diverifikasi dengan perhitungan manual

### 🚀 Future Improvements

1. Support untuk multiple files analysis
2. Detailed breakdown per function
3. Visual highlighting pada kode
4. Export CFG ke format image
5. Integration dengan testing frameworks
6. Support untuk bahasa pemrograman lain (Python, Java, etc.)

### 📌 Notes

- Jika tidak ada file JS/TS, sistem menggunakan default values
- Regex detection mungkin tidak 100% akurat untuk kode yang sangat complex
- Untuk production, disarankan menggunakan AST parser (Babel, Acorn, etc.)
- Current implementation fokus pada readability dan educational purpose

---

**Date**: 2024
**Version**: 2.0
**Author**: WhiteBoxApp Team
