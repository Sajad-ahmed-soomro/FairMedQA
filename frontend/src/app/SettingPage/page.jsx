export default function SettingsPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white p-6 rounded-2xl">
        <h2 className="text-2xl font-bold">Settings</h2>
        <p className="text-emerald-100 text-sm mt-1">Configure your FairMedQA experience</p>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-900 mb-4">Response Settings</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Response Mode</label>
            <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
              <option>Evidence-first (RAG)</option>
              <option>Concise</option>
              <option>Detailed</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Bias Threshold</label>
            <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
              <option>Low (0-30%)</option>
              <option>Medium (30-60%)</option>
              <option>High (60-100%)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Max Sources to Display</label>
            <input 
              type="number" 
              defaultValue={5} 
              min={1} 
              max={10}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-900 mb-4">Notification Preferences</h3>
        <div className="space-y-3">
          {['High bias score alerts', 'Weekly usage reports', 'System updates'].map((item, i) => (
            <label key={i} className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
              <input type="checkbox" defaultChecked={i === 0} className="w-4 h-4 text-blue-600" />
              <span className="text-sm text-gray-700">{item}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-900 mb-4">About FairMedQA</h3>
        <div className="text-sm text-gray-600 space-y-2">
          <p><strong>Version:</strong> 1.0.0</p>
          <p><strong>Last Updated:</strong> November 2025</p>
          <p className="pt-2 border-t border-gray-100">
            FairMedQA provides evidence-based medical answers with automated bias detection and source citations.
          </p>
        </div>
      </div>
    </div>
  );
}
