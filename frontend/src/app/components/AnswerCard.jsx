import BiasBadge from '../components/BiasBadge'
import { Clock } from "lucide-react";
import CitationList from '../components/CitationList'

export default function AnswerCard({ answer }) {
  return (
    <div className="bg-white shadow-sm rounded-xl p-6 border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1">
          <div className="prose prose-sm max-w-none text-gray-800 leading-relaxed">
            {answer.text}
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <BiasBadge score={answer.biasScore ?? 0} />
          <div className="text-xs text-gray-500 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            Confidence: {((answer.confidence) * 100).toFixed(0)}%
          </div>
        </div>
      </div>
      
      <CitationList sources={answer.sources} />
    </div>
  );
}
