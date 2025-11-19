import React, { useState, useEffect } from 'react';
import { AuthorityData, ComplaintCategory } from '../types';

interface EmailComposerProps {
  data: AuthorityData;
}

export const EmailComposer: React.FC<EmailComposerProps> = ({ data }) => {
  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [category, setCategory] = useState<ComplaintCategory>(ComplaintCategory.POTHOLE);
  const [roadName, setRoadName] = useState('');
  const [description, setDescription] = useState('');
  const [generatedBody, setGeneratedBody] = useState('');
  const [gpsLocation, setGpsLocation] = useState<string>('');
  const [isLocating, setIsLocating] = useState(false);

  const getCategorySOP = (cat: ComplaintCategory) => {
    switch(cat) {
      case ComplaintCategory.POTHOLE: return "7 Days";
      case ComplaintCategory.STREETLIGHT: return "48 Hours";
      case ComplaintCategory.GARBAGE: return "24 Hours";
      default: return data.sop_timeline || "Standard SOP";
    }
  };

  const handleGetLocation = () => {
    setIsLocating(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        setGpsLocation(`${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);
        setIsLocating(false);
      }, (error) => {
        alert("Could not retrieve location. Please enable GPS.");
        setIsLocating(false);
      });
    } else {
      alert("Geolocation not supported");
      setIsLocating(false);
    }
  };

  useEffect(() => {
    const loc = data.location !== "Unknown Location" ? ` in ${data.location}` : '';
    const wardStr = data.ward_number && data.ward_number !== 'Uncertain' ? ` - Ward ${data.ward_number}` : '';
    
    // Addressing the lowest authority first
    const officerRole = data.officers?.[0]?.role || 'The Assistant Engineer (AE)';
    const officerName = data.officers?.[0]?.name || '';
    
    const body = `To,
${officerRole} ${officerName ? '- ' + officerName : ''},
Ward No. ${data.ward_number || '_______'}, ${data.ward_name || ''} Office,
${data.municipal_corp}

Copy To:
1. The Commissioner, ${data.municipal_corp}
2. The Honorable MLA, ${data.mla_name} (${data.constituency})

Subject: URGENT: ${category} Report - ${loc}${wardStr}

Respected Sir/Madam,

I am writing to formally report a civic issue falling under Ward No. ${data.ward_number || '___'} jurisdiction.

Category: ${category}
Location: ${roadName || data.location}
GPS Coordinates: ${gpsLocation || '[Insert GPS Coordinates]'}

Description:
${description ? description : 'The condition of the infrastructure here poses a severe risk to public safety.'}

SOP Timeline: I understand that as per citizen charter/SOP, issues regarding ${category} are typically resolved within ${getCategorySOP(category)}.

Request:
I request you to inspect the site and initiate the necessary work immediately. I have attached photographs as proof.

I look forward to a resolution and a complaint reference number.

Sincerely,
${senderName || '[Your Name]'}
${senderPhone || '[Your Phone Number]'}
    `;
    setGeneratedBody(body);
  }, [data, senderName, senderPhone, roadName, description, category, gpsLocation]);

  const handleOpenMail = () => {
    const subject = encodeURIComponent(`Complaint: ${category} - ${data.location}`);
    const body = encodeURIComponent(generatedBody);
    
    // Logic: User sends to the "To" person manually, we just prep the mailto
    // If we had a verified email for the Ward Officer, we would put it here.
    // Currently, we might only have MLA. Protocol is to email the dept and CC the MLA.
    // We will put MLA in CC if available.
    
    let mailtoLink = `mailto:?subject=${subject}&body=${body}`;
    
    if (data.mla_contact && data.mla_contact.includes('@') && !data.mla_contact.includes('No concrete')) {
       mailtoLink += `&cc=${data.mla_contact}`;
    }
    
    window.open(mailtoLink, '_blank');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedBody);
    alert("Draft copied!");
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="bg-indigo-50 px-6 py-4 border-b border-indigo-100 flex items-center justify-between">
        <div>
            <h3 className="text-lg font-bold text-indigo-900">Step 3: Draft & Escalate</h3>
            <p className="text-xs text-indigo-700">Follows official protocol: AE/Ward Officer &rarr; Commissioner &rarr; MLA</p>
        </div>
      </div>
      
      <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Input Form */}
        <div className="space-y-4">
           {/* Category Selector */}
           <div>
             <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Issue Category</label>
             <select 
               value={category}
               onChange={(e) => setCategory(e.target.value as ComplaintCategory)}
               className="w-full rounded-lg border-slate-300 border p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
             >
                {Object.values(ComplaintCategory).map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
             </select>
           </div>

           <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Your Name</label>
                <input 
                  type="text" 
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="w-full rounded-lg border-slate-300 border p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="Full Name"
                />
             </div>
             <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Phone</label>
                <input 
                  type="text" 
                  value={senderPhone}
                  onChange={(e) => setSenderPhone(e.target.value)}
                  className="w-full rounded-lg border-slate-300 border p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="+91..."
                />
             </div>
           </div>

           <div>
             <div className="flex justify-between items-end mb-1">
                <label className="block text-xs font-bold uppercase text-slate-500">Location Details</label>
                <button 
                  onClick={handleGetLocation}
                  className="text-xs text-indigo-600 hover:text-indigo-800 flex items-center gap-1 font-medium"
                  disabled={isLocating}
                >
                  {isLocating ? 'Locating...' : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      Add GPS
                    </>
                  )}
                </button>
             </div>
             <input 
               type="text" 
               value={roadName}
               onChange={(e) => setRoadName(e.target.value)}
               className="w-full rounded-lg border-slate-300 border p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none mb-2"
               placeholder="Road Name / Landmark"
             />
             <input 
               type="text" 
               value={gpsLocation}
               readOnly
               className="w-full rounded-lg border-slate-200 bg-slate-50 border p-2 text-xs text-slate-500 outline-none"
               placeholder="GPS Coordinates (Click 'Add GPS')"
             />
           </div>

           <div>
             <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Description</label>
             <textarea 
               value={description}
               onChange={(e) => setDescription(e.target.value)}
               className="w-full rounded-lg border-slate-300 border p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none h-20 resize-none"
               placeholder="Describe dimensions, hazards, etc..."
             />
           </div>

           {/* Sim Upload */}
           <div className="border-2 border-dashed border-slate-300 rounded-lg p-4 text-center bg-slate-50 hover:bg-white transition-colors cursor-pointer relative">
               <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={() => alert("Photo selected. Please attach to the email manually.")} />
               <p className="text-sm font-medium text-slate-600">Upload Geotagged Photos</p>
               <p className="text-xs text-slate-400 mt-1">Click or Drag files here</p>
           </div>
           <p className="text-[10px] text-slate-400 text-center">
              <span className="text-red-500 font-bold">Warning:</span> Do not upload abusive, defamatory, or unrelated content.
           </p>
        </div>

        {/* Preview & Actions */}
        <div className="flex flex-col h-full">
          <div className="flex justify-between items-center mb-1">
             <label className="block text-xs font-bold uppercase text-slate-500">Draft Preview</label>
          </div>
          
          <div className="flex-grow bg-slate-800 text-slate-200 rounded-lg p-4 border border-slate-700 font-mono text-xs overflow-y-auto whitespace-pre-wrap shadow-inner mb-4 leading-relaxed">
            {generatedBody}
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={handleCopy}
              className="col-span-1 px-4 py-3 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-bold hover:bg-slate-50 transition-colors"
            >
              Copy Text
            </button>
            <button 
              onClick={handleOpenMail}
              className="col-span-1 px-4 py-3 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 shadow-md transition-colors flex items-center justify-center gap-2"
            >
              Open Email App
            </button>
          </div>
          <p className="text-[10px] text-center text-slate-400 mt-3">
            *Using this tool does not guarantee legal action. You are responsible for the content of your report.
          </p>
        </div>

      </div>
    </div>
  );
};