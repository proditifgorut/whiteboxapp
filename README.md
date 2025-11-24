# WhiteBoxApp - White Box Testing Tool

Platform testing white box profesional untuk website dan aplikasi game dengan **analisis kode real-time**.

## 🎉 Update Terbaru: CFG Real Code Analysis!

Control Flow Graph (CFG) sekarang dihasilkan dari **analisis kode aktual** yang Anda upload, bukan simulasi!

### Quick Start:
```bash
# 1. Jalankan server
python -m http.server 8000

# 2. Buka browser
http://localhost:8000

# 3. Upload folder test-sample dan lihat hasilnya!
```

📖 **Baca [QUICK_START.md](QUICK_START.md) untuk panduan lengkap**

## Fitur Utama

### 1. Upload Project
- Drag & drop folder project
- Support multiple files
- Analisis otomatis struktur project

### 2. Proses White Box Testing

#### Step 1: Analisis Struktur Kode
- Memeriksa struktur file dan folder
- Identifikasi dependencies
- Analisis arsitektur aplikasi

#### Step 2: Path Coverage Analysis
- Menganalisis semua jalur eksekusi
- Identifikasi dead code
- Mapping flow control

#### Step 3: Statement Coverage
- Memeriksa setiap statement
- Menghitung coverage percentage
- Identifikasi uncovered code

#### Step 4: Branch Coverage
- Analisis semua percabangan (if/else, switch)
- Memeriksa kondisi boolean
- Validasi logic flow

#### Step 5: Security Analysis
- Deteksi XSS vulnerability
- SQL injection check
- Input validation analysis
- Hardcoded credentials detection

#### Step 6: Generate Report
- Laporan lengkap hasil testing
- Metrics dan statistics
- Rekomendasi perbaikan

### 3. Hasil Testing
- Code coverage percentage
- Jumlah file yang dianalisis
- Issues yang ditemukan
- Security score (1-10)
- Detail analisis per kategori

### 4. Download Report
- Export hasil testing ke file
- Format text report
- Lengkap dengan rekomendasi

## Cara Menggunakan

1. Buka `index.html` di browser
2. Upload folder website atau game dengan cara:
   - Drag & drop folder ke area upload
   - Atau klik area upload untuk memilih folder
3. Tunggu proses testing selesai (6 steps)
4. Lihat hasil testing dan metrics
5. Download report untuk dokumentasi

## Teknologi

- HTML5
- CSS3 (Gradient design, animations)
- Vanilla JavaScript (ES6+)
- Responsive design

## Testing Methodology

WhiteBoxApp menggunakan metodologi white box testing yang mencakup:

- **Statement Coverage**: Memastikan setiap statement dieksekusi
- **Branch Coverage**: Memastikan setiap branch diuji
- **Path Coverage**: Menganalisis semua kemungkinan path
- **Condition Coverage**: Menguji semua kondisi boolean
- **Security Testing**: Analisis vulnerability dan security issues

## Browser Support

- Chrome (recommended)
- Firefox
- Edge
- Safari

## Update Terbaru

### Control Flow Graph (CFG) - Real Analysis
CFG sekarang dihasilkan berdasarkan analisis kode aktual dari file yang di-upload:

- **Analisis Real-time**: Membaca dan menganalisis file JavaScript/TypeScript yang di-upload
- **Decision Points Detection**: Mendeteksi if, else, while, for, switch, case, ternary, &&, ||, catch
- **Process Nodes Detection**: Mendeteksi function declarations, arrow functions, assignments, return statements
- **Dynamic Calculation**: Cyclomatic Complexity dihitung dari struktur kode sebenarnya
- **Accurate Metrics**: Nodes, Edges, dan Regions dihitung berdasarkan analisis aktual

### Cara Kerja CFG Analysis:
1. Upload folder/file JavaScript atau TypeScript
2. Sistem membaca konten file pertama yang ditemukan
3. Menghitung decision points dari keyword: if, else, while, for, switch, case, &&, ||, ?, catch
4. Menghitung process nodes dari: function declarations, arrow functions, assignments, returns
5. Menghasilkan CFG diagram yang merepresentasikan struktur kode aktual
6. Menampilkan metrics: Nodes (N), Edges (E), Regions (R), Complexity (V(G))

### Formula yang Digunakan:
- **V(G) = E - N + 2P** (Graph formula)
- **V(G) = D + 1** (Decision points formula)
- **V(G) = R** (Regions formula)

Semua formula menghasilkan nilai yang konsisten berdasarkan analisis kode aktual.

## Catatan

WhiteBoxApp menggunakan analisis kode real-time untuk menghasilkan metrics yang akurat. Untuk production environment, disarankan menggunakan tools profesional seperti:
- Jest (JavaScript testing)
- Pytest (Python testing)
- JUnit (Java testing)
- SonarQube (Code quality)
- OWASP ZAP (Security testing)

## 📚 Documentation

📖 **[DOCS_INDEX.md](DOCS_INDEX.md) - Complete Documentation Index**

Quick links:
- **[QUICK_START.md](QUICK_START.md)** - Panduan cepat untuk memulai (5 menit)
- **[UPDATE_SUMMARY.md](UPDATE_SUMMARY.md)** - Ringkasan fitur baru (10 menit)
- **[CHANGELOG.md](CHANGELOG.md)** - Detail perubahan lengkap (15 menit)
- **[IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md)** - Technical documentation (20 menit)
- **[test-sample/](test-sample/)** - Sample code untuk testing

## 🎯 Key Features

✅ **Real Code Analysis** - Analisis dari kode aktual, bukan simulasi  
✅ **Accurate Metrics** - Cyclomatic Complexity yang dapat diverifikasi  
✅ **Visual CFG** - Control Flow Graph diagram interaktif  
✅ **Educational** - Cocok untuk belajar dan mengajar  
✅ **Professional Report** - Format laporan skripsi/PKM  

## License

MIT License - Free to use and modify
