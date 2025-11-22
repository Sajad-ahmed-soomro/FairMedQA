import { FileText } from "lucide-react";

export default function CitationList({ sources = [] }) {
  if (!sources.length) return null;

  // Remove duplicates based on URL
  const uniqueSourcesMap = {};
  sources.forEach((s) => {
    // Convert "#" to PubMed link
    const url = s.url === "#" ? `https://pubmed.ncbi.nlm.nih.gov/${s.title}/` : s.url;
    if (!uniqueSourcesMap[url]) {
      uniqueSourcesMap[url] = { title: s.title, url };
    }
  });

  const uniqueSources = Object.values(uniqueSourcesMap);

  return (
    <div className="mt-4 pt-4 border-t border-gray-100">
      <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
        <FileText className="w-4 h-4" />
        <span>Sources ({uniqueSources.length})</span>
      </div>
      <ul className="space-y-2">
        {uniqueSources.map((s, i) => (
          <li key={i} className="text-sm">
            <a
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 hover:text-blue-800 hover:underline flex items-start gap-2"
            >
              <span className="text-gray-400 mt-0.5">[{i + 1}]</span>
              <span>{s.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
