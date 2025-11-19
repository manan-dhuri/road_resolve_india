import React, { useEffect } from 'react';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onClose }) => {
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden animate-fade-in-up">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
          <h2 className="text-lg font-bold text-slate-800">Terms of Use & Disclaimer</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-200 rounded-full text-slate-500 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L10 8.586 4.293 4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto text-slate-600 text-sm leading-relaxed space-y-6">
          
          <p className="font-medium text-slate-800">
            This app helps you find the right government contact to report road and civic issues. It’s a directory and escalation aid, not an official government service.
          </p>

          <p>Use of the app means you agree to the following:</p>

          <section>
            <h3 className="font-bold text-slate-800 mb-2">Accuracy</h3>
            <p>We try to keep contact information and routes updated, but government structures change. Double-check before relying on something critical. The app doesn’t guarantee that any officer will respond or take action.</p>
          </section>

          <section>
            <h3 className="font-bold text-slate-800 mb-2">Your Reports</h3>
            <p>When you submit a report, you’re responsible for what you upload. Stick to facts. Don’t upload abusive messages, personal accusations, private phone numbers, or anything unrelated to the issue. Photos should clearly show the problem and nothing that violates someone’s privacy.</p>
          </section>

          <section>
            <h3 className="font-bold text-slate-800 mb-2">Data</h3>
            <p>The app collects only what’s needed to map your issue to the right authority—location (if you allow it), photos of the problem, and basic app analytics. We don’t share, sell, or store anything unnecessary. No Aadhaar, no biometrics, no personal tracking.</p>
          </section>

          <section>
            <h3 className="font-bold text-slate-800 mb-2">Contacts Listed</h3>
            <p>All contact information shown here is publicly available and tied to official duties. We don’t publish personal or private numbers of officers.</p>
          </section>

          <section>
            <h3 className="font-bold text-slate-800 mb-2">No Government Affiliation</h3>
            <p>This app isn’t run by or endorsed by any municipal corporation, state department, MLA, MP, or ministry. It’s a public utility tool to help you navigate the system faster.</p>
          </section>

          <section>
            <h3 className="font-bold text-slate-800 mb-2">Fair Use</h3>
            <p>Don’t spam officials using automated messages or repeated submissions. If the app provides email or phone escalation options, use them responsibly.</p>
          </section>

          <section>
            <h3 className="font-bold text-slate-800 mb-2">Liability</h3>
            <p>The app isn’t liable for delays, non-responses, or actions taken (or not taken) by any authority. We just help you reach the right door; what happens after that is up to the officials.</p>
          </section>

          <section>
            <h3 className="font-bold text-slate-800 mb-2">Updates</h3>
            <p>Features, contacts, and rules may change as the app improves. Continued use means you’re okay with those updates.</p>
          </section>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
          >
            I Understand
          </button>
        </div>

      </div>
    </div>
  );
};
