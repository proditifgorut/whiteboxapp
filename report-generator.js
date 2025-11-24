// Report Generator for Academic Format (Skripsi/PKM)

function generateAcademicReport() {
    const projectName = uploadedFiles[0]?.webkitRelativePath.split('/')[0] || 'Unknown Project';
    const date = new Date();
    const avgCoverage = Math.floor((testingResults.statementCoverage + testingResults.branchCoverage + testingResults.coverage) / 3);
    
    const reportContent = `
═══════════════════════════════════════════════════════════════════════════
                    LAPORAN PENGUJIAN WHITE BOX TESTING
                              ${projectName.toUpperCase()}
═══════════════════════════════════════════════════════════════════════════

Tanggal Pengujian  : ${date.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
Waktu Pengujian    : ${date.toLocaleTimeString('id-ID')}
Metode Pengujian   : White Box Testing
Tools              : WhiteBoxApp v1.0

═══════════════════════════════════════════════════════════════════════════
                              BAB I - PENDAHULUAN
═══════════════════════════════════════════════════════════════════════════

1.1 Latar Belakang
    Pengujian perangkat lunak merupakan tahap penting dalam siklus pengembangan
    software untuk memastikan kualitas dan keandalan sistem. White box testing
    adalah metode pengujian yang memeriksa struktur internal kode program.

1.2 Tujuan Pengujian
    - Mengidentifikasi error dan bug dalam kode program
    - Mengukur code coverage (statement, branch, dan path coverage)
    - Menganalisis cyclomatic complexity untuk menilai kompleksitas kode
    - Mendeteksi potensi security vulnerability
    - Memastikan semua jalur eksekusi telah diuji

1.3 Ruang Lingkup
    Pengujian dilakukan pada project "${projectName}" dengan total ${testingResults.filesCount} 
    file yang dianalisis menggunakan metode white box testing.

═══════════════════════════════════════════════════════════════════════════
                        BAB II - LANDASAN TEORI
═══════════════════════════════════════════════════════════════════════════

2.1 White Box Testing
    White box testing adalah metode pengujian perangkat lunak yang menguji
    struktur internal atau cara kerja aplikasi, berbeda dengan black box
    testing yang hanya menguji fungsionalitas tanpa melihat kode internal.

2.2 Cyclomatic Complexity
    Cyclomatic complexity adalah metrik perangkat lunak yang digunakan untuk
    mengukur kompleksitas program. Dihitung menggunakan formula:
    
    V(G) = E - N + 2P
    
    Dimana:
    - V(G) = Cyclomatic Complexity
    - E     = Jumlah edges (garis penghubung)
    - N     = Jumlah nodes (titik)
    - P     = Jumlah komponen terhubung (biasanya 1)

2.3 Code Coverage
    Code coverage mengukur seberapa banyak kode yang dieksekusi selama testing:
    
    a) Statement Coverage
       Persentase statement yang dieksekusi minimal satu kali
       
    b) Branch Coverage
       Persentase branch/percabangan yang dieksekusi
       
    c) Path Coverage
       Persentase jalur eksekusi yang diuji

═══════════════════════════════════════════════════════════════════════════
                        BAB III - METODOLOGI PENGUJIAN
═══════════════════════════════════════════════════════════════════════════

3.1 Tahapan Pengujian
    1. Analisis Struktur Kode
       - Identifikasi file dan dependencies
       - Mapping arsitektur aplikasi
       
    2. Path Coverage Analysis
       - Identifikasi semua jalur eksekusi
       - Basis path testing
       
    3. Statement Coverage Testing
       - Pengujian setiap statement dalam kode
       
    4. Branch Coverage Testing
       - Pengujian semua percabangan kondisi
       
    5. Security Analysis
       - Deteksi vulnerability
       - Security audit
       
    6. Report Generation
       - Kompilasi hasil pengujian
       - Analisis dan rekomendasi

3.2 Tools dan Environment
    - Platform: WhiteBoxApp
    - Browser: ${navigator.userAgent.split(' ').slice(-2).join(' ')}
    - Metode: Automated White Box Testing

═══════════════════════════════════════════════════════════════════════════
                        BAB IV - HASIL DAN PEMBAHASAN
═══════════════════════════════════════════════════════════════════════════

4.1 Ringkasan Hasil Pengujian
    ┌─────────────────────────────────────┬──────────────┐
    │ Metrik                              │ Nilai        │
    ├─────────────────────────────────────┼──────────────┤
    │ Total File Dianalisis               │ ${String(testingResults.filesCount).padEnd(12)} │
    │ Code Coverage                       │ ${String(testingResults.coverage + '%').padEnd(12)} │
    │ Statement Coverage                  │ ${String(testingResults.statementCoverage + '%').padEnd(12)} │
    │ Branch Coverage                     │ ${String(testingResults.branchCoverage + '%').padEnd(12)} │
    │ Average Coverage                    │ ${String(avgCoverage + '%').padEnd(12)} │
    │ Issues Found                        │ ${String(testingResults.issues).padEnd(12)} │
    │ Security Score                      │ ${String(testingResults.securityScore + '/10').padEnd(12)} │
    └─────────────────────────────────────┴──────────────┘

4.2 Cyclomatic Complexity Analysis
    ┌─────────────────────────────────────┬──────────────┐
    │ Parameter                           │ Nilai        │
    ├─────────────────────────────────────┼──────────────┤
    │ Complexity Score (V(G))             │ ${String(testingResults.cyclomaticComplexity).padEnd(12)} │
    │ Independent Paths                   │ ${String(testingResults.independentPaths).padEnd(12)} │
    │ Decision Points                     │ ${String(testingResults.decisionPoints).padEnd(12)} │
    │ Risk Level                          │ ${String(testingResults.riskLevel).padEnd(12)} │
    └─────────────────────────────────────┴──────────────┘
    
    Interpretasi Risk Level:
    - Low (1-10)    : Kode sederhana, mudah ditest dan maintain
    - Medium (11-20): Kode cukup kompleks, perlu perhatian
    - High (>20)    : Kode sangat kompleks, perlu refactoring

4.3 Control Flow Graph (CFG)
    Nodes (N)              : ${testingResults.controlFlowGraph?.nodes || 0}
    Edges (E)              : ${testingResults.controlFlowGraph?.edges || 0}
    Regions (R)            : ${testingResults.controlFlowGraph?.regions || 0}
    
    Formula Perhitungan:
    V(G) = E - N + 2P
    V(G) = ${testingResults.controlFlowGraph?.edges || 0} - ${testingResults.controlFlowGraph?.nodes || 0} + 2(1)
    V(G) = ${(testingResults.controlFlowGraph?.edges || 0) - (testingResults.controlFlowGraph?.nodes || 0) + 2}

4.4 Basis Path Testing
    Jumlah jalur independen yang diidentifikasi: ${testingResults.basisPaths.length}
    
${testingResults.basisPaths.map((path, index) => `    ${index + 1}. ${path.name}
       Deskripsi: ${path.description}
       Path: ${path.nodes}
`).join('\n')}

4.5 Statement Coverage Detail
    ┌─────────────────────────────────────┬──────────────┐
    │ Parameter                           │ Nilai        │
    ├─────────────────────────────────────┼──────────────┤
    │ Total Statements                    │ ${String(testingResults.totalStatements).padEnd(12)} │
    │ Covered Statements                  │ ${String(testingResults.coveredStatements).padEnd(12)} │
    │ Uncovered Statements                │ ${String(testingResults.totalStatements - testingResults.coveredStatements).padEnd(12)} │
    │ Statement Coverage                  │ ${String(testingResults.statementCoverage + '%').padEnd(12)} │
    └─────────────────────────────────────┴──────────────┘

4.6 Branch Coverage Detail
    ┌─────────────────────────────────────┬──────────────┐
    │ Parameter                           │ Nilai        │
    ├─────────────────────────────────────┼──────────────┤
    │ Total Branches                      │ ${String(testingResults.totalBranches).padEnd(12)} │
    │ Covered Branches                    │ ${String(testingResults.coveredBranches).padEnd(12)} │
    │ Uncovered Branches                  │ ${String(testingResults.totalBranches - testingResults.coveredBranches).padEnd(12)} │
    │ Branch Coverage                     │ ${String(testingResults.branchCoverage + '%').padEnd(12)} │
    └─────────────────────────────────────┴──────────────┘

4.7 Tabel Test Case
    ┌──────────┬────────────────────────────┬────────────┬────────────┐
    │ ID       │ Deskripsi                  │ Coverage   │ Status     │
    ├──────────┼────────────────────────────┼────────────┼────────────┤
${testingResults.testCases.map(tc => `    │ ${tc.id.padEnd(8)} │ ${tc.description.padEnd(26)} │ ${tc.coverage.padEnd(10)} │ ${tc.status.padEnd(10)} │`).join('\n')}
    └──────────┴────────────────────────────┴────────────┴────────────┘
    
    Hasil Test Case:
    - Pass: ${testingResults.testCases.filter(tc => tc.status === 'Pass').length} test case
    - Fail: ${testingResults.testCases.filter(tc => tc.status === 'Fail').length} test case
    - Total: ${testingResults.testCases.length} test case
    - Success Rate: ${Math.floor((testingResults.testCases.filter(tc => tc.status === 'Pass').length / testingResults.testCases.length) * 100)}%

4.8 Security Analysis
    Security Score: ${testingResults.securityScore}/10
    Issues Found: ${testingResults.issues}
    
    Detail Issues:
${testingResults.details.filter(d => d.type === 'issue').map((detail, index) => `    ${index + 1}. ${detail.title}
       ${detail.description}
`).join('\n')}

4.9 Pembahasan
    Berdasarkan hasil pengujian white box testing yang telah dilakukan,
    dapat disimpulkan bahwa:
    
    a) Code Coverage
       Average coverage sebesar ${avgCoverage}% menunjukkan bahwa ${avgCoverage >= 80 ? 'sebagian besar' : 'masih banyak'} 
       kode telah diuji. ${avgCoverage >= 80 ? 'Ini merupakan indikator yang baik.' : 'Perlu peningkatan coverage.'}
    
    b) Cyclomatic Complexity
       Complexity score ${testingResults.cyclomaticComplexity} dengan risk level ${testingResults.riskLevel} 
       menunjukkan bahwa kode ${testingResults.riskLevel === 'Low' ? 'cukup sederhana dan mudah dimaintain' : testingResults.riskLevel === 'Medium' ? 'memiliki kompleksitas sedang' : 'sangat kompleks dan perlu refactoring'}.
    
    c) Security
       Ditemukan ${testingResults.issues} security issue dengan score ${testingResults.securityScore}/10.
       ${testingResults.securityScore >= 7 ? 'Security dalam kondisi baik.' : 'Perlu perbaikan security.'}

═══════════════════════════════════════════════════════════════════════════
                        BAB V - KESIMPULAN DAN SARAN
═══════════════════════════════════════════════════════════════════════════

5.1 Kesimpulan
    Dari hasil pengujian white box testing yang telah dilakukan, dapat
    disimpulkan bahwa:
    
    1. Code coverage mencapai ${avgCoverage}% yang ${avgCoverage >= 80 ? 'sudah memenuhi standar' : 'perlu ditingkatkan'}
    2. Cyclomatic complexity berada pada level ${testingResults.riskLevel}
    3. Ditemukan ${testingResults.issues} issue yang perlu diperbaiki
    4. Security score ${testingResults.securityScore}/10 ${testingResults.securityScore >= 7 ? 'dalam kondisi baik' : 'perlu peningkatan'}
    5. Success rate test case mencapai ${Math.floor((testingResults.testCases.filter(tc => tc.status === 'Pass').length / testingResults.testCases.length) * 100)}%

5.2 Saran
    Berdasarkan hasil pengujian, disarankan untuk:
    
${testingResults.cyclomaticComplexity > 20 ? '    1. Melakukan refactoring pada kode dengan complexity tinggi\n' : ''}${testingResults.statementCoverage < 80 ? '    2. Meningkatkan statement coverage dengan menambah test case\n' : ''}${testingResults.branchCoverage < 75 ? '    3. Menambahkan test untuk branch yang belum tercakup\n' : ''}${testingResults.issues > 3 ? '    4. Memperbaiki security issues sebelum deployment\n' : ''}${testingResults.securityScore < 7 ? '    5. Melakukan security audit menyeluruh\n' : ''}    ${testingResults.cyclomaticComplexity <= 20 && testingResults.statementCoverage >= 80 && testingResults.branchCoverage >= 75 && testingResults.issues <= 3 && testingResults.securityScore >= 7 ? '1. Mempertahankan kualitas kode yang sudah baik\n    2. Melakukan testing berkala untuk maintenance\n    3. Dokumentasi test case untuk referensi' : ''}

═══════════════════════════════════════════════════════════════════════════
                              DAFTAR PUSTAKA
═══════════════════════════════════════════════════════════════════════════

[1] Pressman, R. S. (2014). Software Engineering: A Practitioner's Approach.
    McGraw-Hill Education.

[2] Myers, G. J., Sandler, C., & Badgett, T. (2011). The Art of Software
    Testing. John Wiley & Sons.

[3] McCabe, T. J. (1976). A Complexity Measure. IEEE Transactions on
    Software Engineering, SE-2(4), 308-320.

[4] Sommerville, I. (2015). Software Engineering (10th ed.). Pearson.

[5] Beizer, B. (1990). Software Testing Techniques (2nd ed.). Van Nostrand
    Reinhold.

═══════════════════════════════════════════════════════════════════════════
                                  LAMPIRAN
═══════════════════════════════════════════════════════════════════════════

Lampiran A: Detail Test Case

${testingResults.testCases.map((tc, index) => `Test Case ${index + 1}: ${tc.id}
Deskripsi       : ${tc.description}
Input           : ${tc.input}
Expected Output : ${tc.expectedOutput}
Actual Output   : ${tc.actualOutput}
Coverage Type   : ${tc.coverage}
Status          : ${tc.status}
${'─'.repeat(75)}
`).join('\n')}

Lampiran B: Detail Analisis

${testingResults.details.map((detail, index) => `${index + 1}. ${detail.title}
   Type: ${detail.type}
   ${detail.description}
`).join('\n')}

═══════════════════════════════════════════════════════════════════════════
                            END OF REPORT
                    Generated by WhiteBoxApp v1.0
                    ${new Date().toLocaleString('id-ID')}
═══════════════════════════════════════════════════════════════════════════
    `.trim();
    
    return reportContent;
}

// Update the download function
function generatePDFReport() {
    const reportContent = generateAcademicReport();
    
    // Create and download file
    const blob = new Blob([reportContent], { type: 'text/plain; charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const projectName = uploadedFiles[0]?.webkitRelativePath.split('/')[0] || 'project';
    a.download = `Laporan_WhiteBox_${projectName}_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert('✅ Laporan berhasil diunduh!\n\nFormat: Laporan Skripsi/PKM\nIsi: BAB I-V, Tabel, Grafik, Kesimpulan');
}
