import {
  professors,
  classrooms,
  courses,
  addLesson,
  findAvailableClassrooms,
  getProfessorSchedule,
  getClassroomUtilization,
  getMostPopularCourseType
} from "./schedule";

// Sample data
classrooms.push(
  { number: "A101", capacity: 40, hasProjector: true },
  { number: "B202", capacity: 24, hasProjector: false },
  { number: "C303", capacity: 60, hasProjector: true }
);

professors.push(
  { id: 1, name: "Dr. Ivanenko", department: "CS" },
  { id: 2, name: "Dr. Petrenko", department: "Math" }
);

courses.push(
  { id: 10, name: "Algorithms", type: "Lecture" },
  { id: 11, name: "Discrete Math", type: "Practice" },
  { id: 12, name: "Web Development", type: "Lab" }
);

addLesson({
  lessonId: 1001,
  courseId: 10,
  professorId: 1,
  classroomNumber: "A101",
  dayOfWeek: "Monday",
  timeSlot: "8:30-10:00"
});

addLesson({
  lessonId: 1002,
  courseId: 12,
  professorId: 1,
  classroomNumber: "C303",
  dayOfWeek: "Wednesday",
  timeSlot: "12:15-13:45"
});

// Output
console.log("Available classrooms on Monday 8:30-10:00:");
console.log(findAvailableClassrooms("8:30-10:00", "Monday"));

console.log("\nSchedule for professor #1:");
console.log(getProfessorSchedule(1));

console.log("\nUtilization of classroom A101 (%):");
console.log(getClassroomUtilization("A101"));

console.log("\nMost popular course type:");
console.log(getMostPopularCourseType());
