
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ClipboardCheck,
  FileText,
  Clock3,
  BookOpen,
  Save,
  Send,
} from "lucide-react";

const initialForm = {
  title: "",
  course: "",
  batch: "",
  type: "Quiz",
  instructions: "",
  duration: 30,
  totalMarks: 20,
  dueDate: "",
  questions: 10,
  tasks: 1,
};

export default function CreateAssessment() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialForm);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (status) => {
    if (!formData.title.trim()) {
      alert("Please enter an assessment title.");
      return;
    }

    if (!formData.course || !formData.batch) {
      alert("Please select a course and batch.");
      return;
    }

    if (!formData.dueDate) {
      alert("Please select a due date.");
      return;
    }

    if (!formData.totalMarks || Number(formData.totalMarks) <= 0) {
      alert("Please enter valid total marks.");
      return;
    }

    const newAssessment = {
      id: `ASM${Date.now()}`,
      ...formData,
      duration: Number(formData.duration),
      totalMarks: Number(formData.totalMarks),
      questions: Number(formData.questions),
      tasks: Number(formData.tasks),
      submissions: 0,
      totalStudents: formData.batch === "Batch A" ? 32
        : formData.batch === "Batch B" ? 28
        : formData.batch === "Batch C" ? 24 : 20,
      status,
      createdAt: new Date().toISOString(),
    };

    try {
      const saved = JSON.parse(
        localStorage.getItem("instructorAssessments") || "[]"
      );

      localStorage.setItem(
        "instructorAssessments",
        JSON.stringify([...saved, newAssessment])
      );

      navigate("/instructor/assessments");
    } catch {
      alert("Unable to save assessment. Please try again.");
    }
  };

  const isQuiz = formData.type === "Quiz";

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <Link
          to="/instructor/assessments"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={17} />
          Back to assessments
        </Link>

        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Create assessment
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Create a quiz or assignment for your students.
          </p>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit("Published");
        }}
        className="grid grid-cols-1 gap-6 lg:grid-cols-3"
      >
        <div className="space-y-6 lg:col-span-2">
          {/* Basic information */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                <ClipboardCheck size={19} />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900">
                  Basic information
                </h2>
                <p className="text-sm text-slate-500">
                  Add the assessment details.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Assessment title *
                </label>
                <input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. JavaScript Fundamentals Quiz"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Assessment type *
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                  >
                    <option value="Quiz">Quiz</option>
                    <option value="Assignment">Assignment</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Total marks *
                  </label>
                  <input
                    type="number"
                    min="1"
                    name="totalMarks"
                    value={formData.totalMarks}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Instructions
                </label>
                <textarea
                  rows={4}
                  name="instructions"
                  value={formData.instructions}
                  onChange={handleChange}
                  placeholder="Explain what students need to do..."
                  className="w-full resize-y rounded-lg border border-slate-200 px-3.5 py-3 text-sm outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </section>

          {/* Course and batch */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                <BookOpen size={19} />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900">
                  Course and batch
                </h2>
                <p className="text-sm text-slate-500">
                  Choose who will receive this assessment.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Course *
                </label>
                <select
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                >
                  <option value="">Select course</option>
                  <option>Full Stack Web Development</option>
                  <option>JavaScript Fundamentals</option>
                  <option>React for Beginners</option>
                  <option>Advanced Node.js</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Batch *
                </label>
                <select
                  name="batch"
                  value={formData.batch}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                >
                  <option value="">Select batch</option>
                  <option>Batch A</option>
                  <option>Batch B</option>
                  <option>Batch C</option>
                  <option>Batch D</option>
                </select>
              </div>
            </div>
          </section>

          {/* Assessment configuration */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-lg bg-amber-50 p-2 text-amber-600">
                {isQuiz ? <Clock3 size={19} /> : <FileText size={19} />}
              </div>
              <div>
                <h2 className="font-semibold text-slate-900">
                  Assessment configuration
                </h2>
                <p className="text-sm text-slate-500">
                  Set the {isQuiz ? "quiz" : "assignment"} requirements.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {isQuiz ? (
                <>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Duration (minutes)
                    </label>
                    <input
                      type="number"
                      min="1"
                      name="duration"
                      value={formData.duration}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Number of questions
                    </label>
                    <input
                      type="number"
                      min="1"
                      name="questions"
                      value={formData.questions}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                    />
                  </div>
                </>
              ) : (
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Number of tasks
                  </label>
                  <input
                    type="number"
                    min="1"
                    name="tasks"
                    value={formData.tasks}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                  />
                </div>
              )}

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Due date *
                </label>
                <input
                  type="date"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </section>
        </div>

        {/* Side panel */}
        <aside className="space-y-5">
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-900">Assessment summary</h2>

            <div className="mt-5 space-y-4 text-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-500">Type</span>
                <span className="font-medium text-slate-900">
                  {formData.type}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-500">Total marks</span>
                <span className="font-medium text-slate-900">
                  {formData.totalMarks || 0}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-500">Questions / Tasks</span>
                <span className="font-medium text-slate-900">
                  {isQuiz ? formData.questions : formData.tasks}
                </span>
              </div>
              {isQuiz && (
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-500">Duration</span>
                  <span className="font-medium text-slate-900">
                    {formData.duration} min
                  </span>
                </div>
              )}
              <div className="border-t border-slate-100 pt-4">
                <p className="text-slate-500">Selected batch</p>
                <p className="mt-1 font-medium text-slate-900">
                  {formData.batch || "Not selected"}
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-900">Publishing</h2>
            <p className="mt-2 text-sm leading-5 text-slate-500">
              Save this assessment as a draft or publish it for students.
            </p>

            <button
              type="button"
              onClick={() => handleSubmit("Draft")}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <Save size={16} />
              Save as draft
            </button>

            <button
              type="submit"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
            >
              <Send size={16} />
              Publish assessment
            </button>
          </section>
        </aside>
      </form>
    </div>
  );
}
