import React, { useState } from 'react';
import { Header } from './components/Header';
import { SearchSection } from './components/SearchSection';
import { ResultsGrid } from './components/ResultsGrid';
import { EmailComposer } from './components/EmailComposer';
import { LoadingSpinner } from './components/LoadingSpinner';
import { TermsModal } from './components/TermsModal';
import { fetchAuthorityInfo } from './services/geminiService';
import { AuthorityData, AppState } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [data, setData] = useState<AuthorityData | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isTermsOpen, setIsTermsOpen] = useState(false);

  const handleSearch = async (query: string) => {
    setState(AppState.LOADING);
    setErrorMsg('');
    try {
      const result = await fetchAuthorityInfo(query);
      setData(result);
      setState(AppState.RESULTS);
    } catch (error) {
      console.error(error);
      setErrorMsg("We couldn't identify the authorities for this location. Please try a more specific address (e.g., 'MG Road, Bangalore' instead of just 'MG Road').");
      setState(AppState.ERROR);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      <main className="flex-grow w-full max-w-4xl mx-auto px-4 py-8">
        
        <SearchSection onSearch={handleSearch} isLoading={state === AppState.LOADING} />

        {state === AppState.LOADING && <LoadingSpinner />}

        {state === AppState.ERROR && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-r-lg">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">{errorMsg}</p>
              </div>
            </div>
          </div>
        )}

        {state === AppState.RESULTS && data && (
          <div className="animate-fade-in-up">
            <ResultsGrid data={data} />
            <EmailComposer data={data} />
          </div>
        )}
        
        {state === AppState.IDLE && (
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 text-center">
                  <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    1
                  </div>
                  <h3 className="font-semibold text-slate-800 mb-2">Identify Location</h3>
                  <p className="text-sm text-slate-500">Enter the road name or a maps link. We use AI to find the specific constituency.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 text-center">
                  <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    2
                  </div>
                  <h3 className="font-semibold text-slate-800 mb-2">Find Authority</h3>
                  <p className="text-sm text-slate-500">Get the name of the MLA and the municipal corporation responsible for maintenance.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 text-center">
                  <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    3
                  </div>
                  <h3 className="font-semibold text-slate-800 mb-2">Take Action</h3>
                  <p className="text-sm text-slate-500">Draft a professional complaint email instantly and escalate the issue with photos.</p>
              </div>
           </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-6 mt-8">
        <div className="max-w-4xl mx-auto px-4 text-center">
           <p className="text-slate-400 text-sm">RoadResolve India &copy; {new Date().getFullYear()}</p>
           <p className="text-slate-400 text-xs mt-1">Data provided by AI and Google Search. Not a government affiliated service.</p>
           <button 
             onClick={() => setIsTermsOpen(true)}
             className="text-indigo-500 hover:text-indigo-700 text-xs mt-3 underline decoration-indigo-200 hover:decoration-indigo-500 transition-all"
           >
             Terms of Use & Disclaimer
           </button>
        </div>
      </footer>

      <TermsModal isOpen={isTermsOpen} onClose={() => setIsTermsOpen(false)} />
    </div>
  );
};

export default App;
