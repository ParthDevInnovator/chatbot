import React from 'react';

const AdminPanel = () => {
  return (
    <div className="bg-gray-900 min-h-screen p-8 text-white">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-10 text-blue-400">Admin Dashboard ⚙️</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Update Syllabus Form */}
          <div className="bg-gray-800 p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">Update Syllabus Links</h2>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="branchSyllabus" className="block mb-1">Branch</label>
                <select id="branchSyllabus" className="w-full bg-gray-700 p-2 rounded">
                  <option>Computer Engineering</option>
                  <option>Information Technology</option>
                </select>
              </div>
              <div>
                <label htmlFor="syllabusLink" className="block mb-1">New Syllabus Link</label>
                <input type="url" id="syllabusLink" className="w-full bg-gray-700 p-2 rounded" placeholder="https://..."/>
              </div>
              <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">Update</button>
            </form>
          </div>

          {/* Add Notice Form */}
          <div className="bg-gray-800 p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">Post a New Notice</h2>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="noticeTitle" className="block mb-1">Notice Title</label>
                <input type="text" id="noticeTitle" className="w-full bg-gray-700 p-2 rounded" placeholder="e.g., Exam Schedule Update"/>
              </div>
              <div>
                <label htmlFor="noticeContent" className="block mb-1">Content</label>
                <textarea id="noticeContent" rows="3" className="w-full bg-gray-700 p-2 rounded"></textarea>
              </div>
              <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">Post Notice</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;