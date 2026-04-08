const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/examSystem', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log('❌ MongoDB Error:', err));

// ─── SCHEMAS ────────────────────────────────────────────────────────────────

const questionSchema = new mongoose.Schema({
  text: String,
  options: [String],
  correct: Number, // index of correct option
  subject: String
});

const examSchema = new mongoose.Schema({
  title: String,
  subject: String,
  duration: Number, // minutes
  questions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Question' }],
  createdAt: { type: Date, default: Date.now }
});

const resultSchema = new mongoose.Schema({
  studentName: String,
  examId: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam' },
  examTitle: String,
  answers: [Number],
  score: Number,
  total: Number,
  percentage: Number,
  submittedAt: { type: Date, default: Date.now }
});

const Question = mongoose.model('Question', questionSchema);
const Exam     = mongoose.model('Exam', examSchema);
const Result   = mongoose.model('Result', resultSchema);

// ─── QUESTION ROUTES ────────────────────────────────────────────────────────

// Get all questions
app.get('/api/questions', async (req, res) => {
  const questions = await Question.find();
  res.json(questions);
});

// Add a question
app.post('/api/questions', async (req, res) => {
  const q = new Question(req.body);
  await q.save();
  res.json({ message: 'Question added', question: q });
});

// Delete a question
app.delete('/api/questions/:id', async (req, res) => {
  await Question.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

// ─── EXAM ROUTES ────────────────────────────────────────────────────────────

// Get all exams
app.get('/api/exams', async (req, res) => {
  const exams = await Exam.find().populate('questions');
  res.json(exams);
});

// Get single exam
app.get('/api/exams/:id', async (req, res) => {
  const exam = await Exam.findById(req.params.id).populate('questions');
  res.json(exam);
});

// Create exam
app.post('/api/exams', async (req, res) => {
  const exam = new Exam(req.body);
  await exam.save();
  res.json({ message: 'Exam created', exam });
});

// Delete exam
app.delete('/api/exams/:id', async (req, res) => {
  await Exam.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

// ─── RESULT ROUTES ───────────────────────────────────────────────────────────

// Submit exam & calculate score
app.post('/api/results', async (req, res) => {
  const { studentName, examId, answers } = req.body;
  const exam = await Exam.findById(examId).populate('questions');
  
  let score = 0;
  exam.questions.forEach((q, i) => {
    if (answers[i] === q.correct) score++;
  });

  const total = exam.questions.length;
  const percentage = Math.round((score / total) * 100);

  const result = new Result({
    studentName,
    examId,
    examTitle: exam.title,
    answers,
    score,
    total,
    percentage
  });
  await result.save();
  res.json({ score, total, percentage });
});

// Get all results
app.get('/api/results', async (req, res) => {
  const results = await Result.find().sort({ submittedAt: -1 });
  res.json(results);
});

// Serve frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
