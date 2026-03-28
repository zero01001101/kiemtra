export const APP_CONFIG = {
  appName: 'Hóa 10 - Tạo đề theo ma trận',
  examTitle: 'Đề khảo sát Hóa học 10',
  schoolYear: '2025 - 2026',
  durationMinutes: 45,
  scorePerUnit: 0.25,
  totalUnits: 40,
  totalScore: 10,
  storageKeys: {
    activeExam: 'chem10_active_exam_v1',
    examHistory: 'chem10_exam_history_v1',
    lastCompletedExam: 'chem10_last_completed_exam_v1'
  },
  topicLabels: {
    atomic: 'Cấu tạo nguyên tử',
    periodic: 'Bảng tuần hoàn',
    bonding: 'Liên kết hóa học',
    redox: 'Phản ứng oxi hóa - khử',
    enthalpy: 'Năng lượng hóa học',
    rate: 'Tốc độ phản ứng'
  },
  levelLabels: {
    biet: 'Biết',
    hieu: 'Hiểu',
    van_dung: 'Vận dụng'
  },
  matrixSummary: [
    { type: 'Nhiều lựa chọn', count: 18, score: 4.5 },
    { type: 'Đúng / Sai', count: 4, score: 4.0, note: '4 câu × 4 ý = 16 ý chấm' },
    { type: 'Trả lời ngắn', count: 6, score: 1.5 }
  ],
  blueprint: {
    mcq: [
      { topic: 'atomic', count: 4 },
      { topic: 'periodic', count: 3 },
      { topic: 'bonding', count: 4 },
      { topic: 'redox', count: 2 },
      { topic: 'enthalpy', count: 2 },
      { topic: 'rate', count: 3 }
    ],
    trueFalse: [
      { topic: 'bonding', count: 1 },
      { topic: 'redox', count: 1 },
      { topic: 'enthalpy', count: 1 },
      { topic: 'rate', count: 1 }
    ],
    short: [
      { topic: 'atomic', count: 1 },
      { topic: 'periodic', count: 1 },
      { topic: 'bonding', count: 1 },
      { topic: 'redox', count: 1 },
      { topic: 'enthalpy', count: 1 },
      { topic: 'rate', count: 1 }
    ]
  }
};
