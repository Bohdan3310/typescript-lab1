// ====== Union types and aliases ======
type DayOfWeek = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday";

type TimeSlot =
  | "8:30-10:00"
  | "10:15-11:45"
  | "12:15-13:45"
  | "14:00-15:30"
  | "15:45-17:15";

type CourseType = "Lecture" | "Seminar" | "Lab" | "Practice";

// ====== Core structures ======
type Professor = {
  id: number;
  name: string;
  department: string;
};

type Classroom = {
  number: string;
  capacity: number;
  hasProjector: boolean;
};

type Course = {
  id: number;
  name: string;
  type: CourseType;
};

type Lesson = {
  lessonId: number;
  courseId: number;
  professorId: number;
  classroomNumber: string;
  dayOfWeek: DayOfWeek;
  timeSlot: TimeSlot;
};

type ScheduleConflict = {
  type: "ProfessorConflict" | "ClassroomConflict";
  lessonDetails: Lesson;
};

// ====== Data arrays ======
const professors: Professor[] = [];
const classrooms: Classroom[] = [];
const courses: Course[] = [];
const schedule: Lesson[] = [];

// ====== Helpers ======
const existsProfessor = (id: number): boolean =>
  professors.some((p) => p.id === id);
const existsCourse = (id: number): boolean =>
  courses.some((c) => c.id === id);
const existsClassroom = (num: string): boolean =>
  classrooms.some((r) => r.number === num);
const lessonsAt = (day: DayOfWeek, slot: TimeSlot): Lesson[] =>
  schedule.filter((l) => l.dayOfWeek === day && l.timeSlot === slot);

// ====== Functions ======
function addProfessor(professor: Professor): void {
  if (professors.some((p) => p.id === professor.id)) {
    console.warn("Professor with this id already exists.");
    return;
  }
  professors.push(professor);
}

function addLesson(lesson: Lesson): boolean {
  if (!existsProfessor(lesson.professorId)) {
    console.warn("Professor does not exist.");
    return false;
  }
  if (!existsCourse(lesson.courseId)) {
    console.warn("Course does not exist.");
    return false;
  }
  if (!existsClassroom(lesson.classroomNumber)) {
    console.warn("Classroom does not exist.");
    return false;
  }
  if (schedule.some((l) => l.lessonId === lesson.lessonId)) {
    console.warn("Lesson with this lessonId already exists.");
    return false;
  }
  const conflict = validateLesson(lesson);
  if (conflict) {
    console.warn(
      `Conflict: ${conflict.type} at ${lesson.dayOfWeek} ${lesson.timeSlot}`
    );
    return false;
  }
  schedule.push(lesson);
  return true;
}

function findAvailableClassrooms(
  timeSlot: TimeSlot,
  dayOfWeek: DayOfWeek
): string[] {
  const occupied = new Set(
    lessonsAt(dayOfWeek, timeSlot).map((l) => l.classroomNumber)
  );
  return classrooms.map((r) => r.number).filter((num) => !occupied.has(num));
}

function getProfessorSchedule(professorId: number): Lesson[] {
  return schedule
    .filter((l) => l.professorId === professorId)
    .sort((a, b) => {
      const dayOrder: DayOfWeek[] = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
      ];
      const slotOrder: TimeSlot[] = [
        "8:30-10:00",
        "10:15-11:45",
        "12:15-13:45",
        "14:00-15:30",
        "15:45-17:15",
      ];
      const d = dayOrder.indexOf(a.dayOfWeek) - dayOrder.indexOf(b.dayOfWeek);
      return d !== 0
        ? d
        : slotOrder.indexOf(a.timeSlot) - slotOrder.indexOf(b.timeSlot);
    });
}

function validateLesson(lesson: Lesson): ScheduleConflict | null {
  const sameTime = lessonsAt(lesson.dayOfWeek, lesson.timeSlot);
  const professorClash = sameTime.find(
    (l) => l.professorId === lesson.professorId
  );
  if (professorClash) {
    return { type: "ProfessorConflict", lessonDetails: professorClash };
  }
  const roomClash = sameTime.find(
    (l) => l.classroomNumber === lesson.classroomNumber
  );
  if (roomClash) {
    return { type: "ClassroomConflict", lessonDetails: roomClash };
  }
  return null;
}

function getClassroomUtilization(classroomNumber: string): number {
  if (!existsClassroom(classroomNumber)) {
    console.warn("Classroom does not exist.");
    return 0;
  }
  const used = schedule.filter((l) => l.classroomNumber === classroomNumber)
    .length;
  const totalPossible = 5 * 5;
  return Math.round((used / totalPossible) * 100);
}

function getMostPopularCourseType(): CourseType {
  const count: Record<CourseType, number> = {
    Lecture: 0,
    Seminar: 0,
    Lab: 0,
    Practice: 0,
  };
  for (const l of schedule) {
    const course = courses.find((c) => c.id === l.courseId);
    if (course) count[course.type] += 1;
  }
  const order: CourseType[] = ["Lecture", "Seminar", "Lab", "Practice"];
  let best: CourseType = order[0]!; // гарантовано не undefined
  for (const t of order) {
    if (count[t] > count[best]) best = t;
  }
  return best;
}

function reassignClassroom(
  lessonId: number,
  newClassroomNumber: string
): boolean {
  const idx = schedule.findIndex((l) => l.lessonId === lessonId);
  if (idx === -1) {
    console.warn("Lesson not found.");
    return false;
  }
  if (!existsClassroom(newClassroomNumber)) {
    console.warn("New classroom does not exist.");
    return false;
  }
  const updated: Lesson = { ...schedule[idx]!, classroomNumber: newClassroomNumber };
  const conflict = validateLesson(updated);
  if (conflict) {
    console.warn(
      `Cannot reassign. Conflict: ${conflict.type} at ${updated.dayOfWeek} ${updated.timeSlot}`
    );
    return false;
  }
  schedule[idx] = updated;
  return true;
}

function cancelLesson(lessonId: number): void {
  const idx = schedule.findIndex((l) => l.lessonId === lessonId);
  if (idx === -1) {
    console.warn("Lesson not found.");
    return;
  }
  schedule.splice(idx, 1);
}

// ====== Export ======
export {
  DayOfWeek,
  TimeSlot,
  CourseType,
  Professor,
  Classroom,
  Course,
  Lesson,
  ScheduleConflict,
  professors,
  classrooms,
  courses,
  schedule,
  addProfessor,
  addLesson,
  findAvailableClassrooms,
  getProfessorSchedule,
  validateLesson,
  getClassroomUtilization,
  getMostPopularCourseType,
  reassignClassroom,
  cancelLesson,
};
