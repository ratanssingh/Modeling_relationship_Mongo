const mongoose = require('mongoose');
require('dotenv').config();

async function connectDB() {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI || 'mongodb+srv://ratanssingh13_db_user:<db_password>@cluster0.hijdctk.mongodb.net/?appName=Cluster0'
    );
    console.log(' MongoDB connected');
  } catch (err) {
    console.error(' MongoDB connection error:', err);
    process.exit(1);
  }
}

const Student = require('./models/Student');
const Profile = require('./models/Profile');
const Teacher = require('./models/Teacher');
const Course = require('./models/Course');
const Enrollment = require('./models/Enrollment');

async function runDemo() {
  try {
    await Student.deleteMany();
    await Profile.deleteMany();
    await Teacher.deleteMany();
    await Course.deleteMany();
    await Enrollment.deleteMany();

    const student = await Student.create({
      name: 'Ratan',
      email: 'ratan@example.com',
      age: 25
    });
    const profile = await Profile.create({
      bio: 'Loves coding',
      hobbies: ['coding', 'gaming'],
      studentId: student._id
    });

    const teacher = await Teacher.create({
      name: 'Mr. Sharma',
      subject: 'Math'
    });
    const course1 = await Course.create({
      title: 'Algebra',
      description: 'Basic algebra course',
      teacherId: teacher._id
    });
    const course2 = await Course.create({
      title: 'Geometry',
      description: 'Geometry course',
      teacherId: teacher._id
    });

    await Enrollment.create({ studentId: student._id, courseId: course1._id });

    const studentWithProfile = await Profile.findOne({ studentId: student._id }).populate('studentId');
    console.log('\n👤 One-to-One: Student + Profile');
    console.log(studentWithProfile);

    const teacherCourses = await Course.find({ teacherId: teacher._id }).populate('teacherId');
    console.log('\n📚 One-to-Many: Teacher + Courses');
    console.log(teacherCourses);

    const enrolled = await Enrollment.find({ studentId: student._id }).populate('courseId');
    console.log('\n🎓 Many-to-Many: Student + Enrolled Courses');
    console.log(enrolled);
  } catch (err) {
    console.error('❌ Error in runDemo:', err);
  } finally {
    await mongoose.connection.close();
    console.log('🔒 MongoDB connection closed');
  }
}
connectDB().then(runDemo);
