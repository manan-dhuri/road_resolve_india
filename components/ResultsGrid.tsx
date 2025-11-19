import React from 'react';
import { AuthorityData } from '../types';

interface ResultsGridProps {
  data: AuthorityData;
}

export const ResultsGrid: React.FC<ResultsGridProps> = ({ data }) => {
  const hasValidEmail = data.mla_contact && data.mla_contact.includes('@') && !data.mla_contact.includes('No concrete evidence');

  return (
    <div className="space-y-6 mb-8">
      
      {/* Escalation Ladder Visual */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="bg-slate-50 px-4 py-3 border-b border-slate-200">
           <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Official Escalation Hierarchy</h3>
        </div>
        <div className="p-5">
           <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative">
              {/* Connecting Line (Desktop) */}
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -z-10"></div>

              {/* Level 1: Ward */}
              <div className="flex-1 bg-white p-4 rounded-lg border-2 border-green-100 w-full relative">
                 <span className="absolute -top-3 left-4 bg-green-100 text-green-800 text-xs font-bold px-2 py-0.5 rounded border border-green-200">Level 1: Ground Zero</span>
                 <h4 className="font-bold text-slate-800">Ward #{data.ward_number}</h4>
                 <p className="text-sm text-slate-600 mb-2">{data.ward_name || 'Local Ward'}</p>
                 <div className="text-xs text-slate-500 bg-slate-50 p-2 rounded border border-slate-100">
                    <strong>Officer:</strong> {data.officers?.[0]?.role || 'Assistant Engineer (AE)'}<br/>
                    {data.officers?.[0]?.name && <span className="text-slate-800">{data.officers[0].name}</span>}
                    {data.ward_office_address && <div className="mt-1 italic text-[10px]">{data.ward_office_address}</div>}
                 </div>
              </div>

              {/* Arrow Mobile */}
              <div className="md:hidden text-slate-300 text-2xl self-center">↓</div>

              {/* Level 2: Zone/Portal */}
              <div className="flex-1 bg-white p-4 rounded-lg border-2 border-blue-100 w-full relative">
                 <span className="absolute -top-3 left-4 bg-blue-100 text-blue-800 text-xs font-bold px-2 py-0.5 rounded border border-blue-200">Level 2: Zonal Body</span>
                 <h4 className="font-bold text-slate-800">{data.municipal_corp}</h4>
                 <p className="text-xs text-slate-500 mb-2">Maintenance Authority: {data.maintenance_authority}</p>
                 
                 {data.grievance_portal_url ? (
                    <a href={data.grievance_portal_url} target="_blank" rel="noopener noreferrer" className="block text-center bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2 px-2 rounded transition-colors">
                       File on {data.grievance_portal_name || 'Official Portal'}
                    </a>
                 ) : (
                    <div className="text-xs text-slate-400 text-center italic">Portal not found</div>
                 )}
                 {data.sop_timeline && <p className="text-[10px] text-center mt-1 text-slate-500">SOP: {data.sop_timeline} Resolution</p>}
              </div>

               {/* Arrow Mobile */}
               <div className="md:hidden text-slate-300 text-2xl self-center">↓</div>

              {/* Level 3: MLA */}
              <div className="flex-1 bg-white p-4 rounded-lg border-2 border-orange-100 w-full relative">
                 <span className="absolute -top-3 left-4 bg-orange-100 text-orange-800 text-xs font-bold px-2 py-0.5 rounded border border-orange-200">Level 3: Legislative</span>
                 <h4 className="font-bold text-slate-800">{data.mla_name}</h4>
                 <p className="text-xs text-orange-700 font-semibold mb-2">{data.mla_party}</p>
                 <div className="text-xs text-slate-500">
                    <p className="mb-1">Constituency: <strong>{data.constituency}</strong></p>
                    {hasValidEmail ? (
                        <span className="text-indigo-600 break-all">{data.mla_contact}</span>
                    ) : (
                        <span className="text-slate-400 italic text-[10px]">No verified email</span>
                    )}
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Disclaimer Section */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex gap-3 items-start">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
        <div className="text-xs text-yellow-900 leading-relaxed">
          <strong>Important:</strong> This is an aggregator tool, not a government website. 
          Always try filing a complaint on the <span className="font-semibold">Level 2</span> portal first. 
          Escalate to Level 3 (MLA) only if no action is taken after the SOP timeline. 
          We do not guarantee action. Data is AI-retrieved and should be verified.
        </div>
      </div>

      {/* Sources */}
      {data.sources && data.sources.length > 0 && (
        <div className="px-1">
          <p className="text-[10px] text-slate-400">Sources: 
            {data.sources.map((s, i) => (
              <a key={i} href={s} target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline ml-1 mr-2 truncate inline-block max-w-xs align-bottom">
                [{i + 1}] {new URL(s).hostname}
              </a>
            ))}
          </p>
        </div>
      )}
    </div>
  );
};