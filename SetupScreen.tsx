
import React, { useState } from 'react';
import { type TutorConfig } from '../types';
import { SUBJECTS, GRADES, LEARNING_PACES } from '../constants';

interface SetupScreenProps {
  onSetupComplete: (config: TutorConfig) => void;
}

const SetupScreen: React.FC<SetupScreenProps> = ({ onSetupComplete }) => {
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [grade, setGrade] = useState(GRADES[0]);
  const [learningPace, setLearningPace] = useState(LEARNING_PACES[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSetupComplete({ subject, grade, learningPace });
  };

  return (
    <div className="flex items-center justify-center h-full">
      <div className="w-full max-w-lg p-8 space-y-8 bg-white rounded-2xl shadow-lg">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-blue-600">AI Tutor</h1>
          <p className="mt-2 text-gray-600">Trợ lý học tập ảo</p>
          <p className="mt-4 text-sm text-gray-500">
            Hãy cùng thiết lập môi trường học tập phù hợp nhất cho em nhé!
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Môn học</label>
            <select
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
              {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="grade" className="block text-sm font-medium text-gray-700">Khối lớp</label>
            <select
              id="grade"
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
              {GRADES.map((g) => <option key={g}>{g}</option>)}
            </select>
          </div>
           <div>
            <label htmlFor="learningPace" className="block text-sm font-medium text-gray-700">Phong cách học tập</label>
            <select
              id="learningPace"
              value={learningPace}
              onChange={(e) => setLearningPace(e.target.value)}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
              {LEARNING_PACES.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            Bắt đầu học
          </button>
        </form>
      </div>
    </div>
  );
};

export default SetupScreen;
