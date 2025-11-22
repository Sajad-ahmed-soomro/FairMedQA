
export default function Message({ m }) {
  return (
    <div className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`${
        m.from === 'user' 
          ? 'bg-blue-600 text-white' 
          : 'bg-gray-50 text-gray-900 border border-gray-200'
      } p-4 rounded-2xl max-w-[80%] shadow-sm`}>
        <div className="text-sm whitespace-pre-wrap leading-relaxed">{m.text}</div>
      </div>
    </div>
  );
}
