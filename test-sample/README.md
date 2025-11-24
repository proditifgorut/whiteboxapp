# Test Sample Folder

Folder ini berisi contoh file JavaScript untuk testing WhiteBoxApp.

## File: calculator.js

File ini berisi beberapa fungsi dengan berbagai tingkat kompleksitas:

### 1. calculator(operation, a, b)
- **Decision Points**: 5 (4 if-else + 1 nested if)
- **Complexity**: 6
- Operasi: add, subtract, multiply, divide
- Error handling untuk division by zero

### 2. factorial(n)
- **Decision Points**: 3 (2 if + 1 for loop)
- **Complexity**: 4
- Menghitung faktorial dari angka
- Error handling untuk negative number

### 3. isPrime(num)
- **Decision Points**: 5 (4 if + 1 for loop)
- **Complexity**: 6
- Mengecek apakah angka adalah bilangan prima
- Optimized dengan sqrt check

### 4. gradeCalculator(score)
- **Decision Points**: 4 (4 if-else)
- **Complexity**: 5
- Konversi score ke grade (A, B, C, D, F)

## Total Complexity
- **Total Decision Points**: ~17
- **Total Cyclomatic Complexity**: ~21
- **Risk Level**: Medium-High

## Cara Testing
1. Upload folder `test-sample` ke WhiteBoxApp
2. Lihat hasil analisis CFG
3. Perhatikan bagaimana decision points dan process nodes terdeteksi
4. Bandingkan hasil dengan perhitungan manual

## Expected Results
- Nodes (N): ~25-30
- Edges (E): ~40-45
- Regions (R): ~21
- Complexity (V(G)): ~21
- Risk Level: Medium
