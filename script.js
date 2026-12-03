class Student {
  constructor(id, name, grades, attendance) {
    this.id = id;
    this.name = name;
    this.grades = grades;
    this.attendance = attendance;
  }

  getAverage() {
    return this.grades.reduce((a, b) => a + b, 0) / this.grades.length;
  }

  // التقديرات بدون E
  getGrade() {
    const av = this.getAverage();
    if (av >= 90) return 'A';
    else if (av >= 80) return 'B';
    else if (av >= 70) return 'C';
    else if (av >= 60) return 'D';
    else return 'F';
  }

  getFinalResult() {
    if (this.getAverage() >= 50 && this.attendance >= 75) return 'ناجح';
    else return 'يحتاج مراجعة';
  }
}

// تحديث الأسماء والدرجات
const studentsList = [
  new Student(1, 'ضحى', [95, 92, 96], 98),
  new Student(2, 'عبد الرحمن', [82, 85, 79], 90),
  new Student(3, 'آية', [71, 74, 68], 85),
  new Student(4, 'صفية', [46, 48, 44], 92), // متعثرة (تستحق الرأفة)
  new Student(5, 'جنى', [62, 65, 60], 88),
  new Student(6, 'أحمد', [41, 43, 45], 80), // متعثر (يستحق الرأفة)
  new Student(7, 'إيمان', [32, 35, 30], 70) // راسبة (أقل من 40)
];

// عرض جميع الطلاب في الصفحة
const allListEl = document.getElementById('all-list');
studentsList.forEach(s => {
  const li = document.createElement('li');
  li.textContent = `ID: ${s.id} | ${s.name} | متوسط: ${s.getAverage().toFixed(2)} | تقدير: ${s.getGrade()} | نتيجة: ${s.getFinalResult()}`;
  allListEl.appendChild(li);
});

// فلترة الطلاب المتعثرين (بين 40 و 49)
const failedStudents = studentsList.filter(s => {
  const a = s.getAverage();
  return a >= 40 && a <= 49;
});
document.getElementById('failed-names').textContent = failedStudents.length > 0 
  ? failedStudents.map(s => s.name).join('، ') 
  : 'لا يوجد طلاب متعثرون';

// تطبيق درجات الرأفة (+5 درجات لكل مادة)
const afterRafa = failedStudents.map(s => {
  const ng = s.grades.map(g => Math.min(100, g + 5));
  return new Student(s.id, s.name, ng, s.attendance);
});

const rafaListEl = document.getElementById('rafa-list');
afterRafa.forEach(s => {
  const li = document.createElement('li');
  li.textContent = `${s.name} | المتوسط الجديد: ${s.getAverage().toFixed(2)} | التقدير الجديد: ${s.getGrade()} | الحالة: ${s.getFinalResult()}`;
  rafaListEl.appendChild(li);
});

// حساب المتوسط العام بعد التعديل
const updatedStudentsList = studentsList.map(original => {
  const adjusted = afterRafa.find(f => f.id === original.id);
  return adjusted ? adjusted : original;
});

const totalGeneralSum = updatedStudentsList.reduce((acc, s) => acc + s.getAverage(), 0);
const finalGeneralAvg = totalGeneralSum / updatedStudentsList.length;

document.getElementById('final-avg-text').textContent = `المتوسط العام لجميع الطلاب بعد التعديل: ${finalGeneralAvg.toFixed(2)}`;