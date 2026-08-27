import React, { useState } from 'react';
import { Video, Phone, MessageSquare, Send, Calendar, Clock, Pill, CheckCircle2, AlertCircle, X } from 'lucide-react';
import { PatientProfile } from '../../types';

interface Props {
  patient: PatientProfile;
  onClose: () => void;
}

export const TelemedicineModal: React.FC<Props> = ({ patient, onClose }) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'video' | 'prescription'>('chat');
  const [messages, setMessages] = useState<{ sender: string; text: string; time: string }[]>([
    { sender: 'Dr. Anita Sharma', text: 'Hello Rajesh, I reviewed your recent blood glucose report. How are you feeling today?', time: '10:30 AM' },
    { sender: 'Rajesh Kumar', text: 'Good morning Doctor. Feeling slightly fatigued after evening walks.', time: '10:31 AM' }
  ]);
  const [inputMsg, setInputMsg] = useState('');

  const handleSendMessage = () => {
    if (!inputMsg.trim()) return;
    setMessages([...messages, { sender: 'Rajesh Kumar', text: inputMsg.trim(), time: 'Just now' }]);
    setInputMsg('');
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: 'Dr. Anita Sharma', text: 'Thank you for updating me. Continue current dosage and monitor vitals on your Smart Watch.', time: 'Just now' }
      ]);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-3xl bg-navy-900 border border-cyan-500/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-navy-800 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Video className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-white text-lg">Telemedicine Consultation Suite</h2>
              <p className="text-xs text-slate-400">Attending: Dr. Anita Sharma (Cardiology Specialist)</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-white/10 bg-navy-950 px-6 pt-2 gap-2">
          <button
            onClick={() => setActiveTab('chat')}
            className={`pb-3 text-xs font-bold px-4 border-b-2 transition flex items-center gap-1.5 ${
              activeTab === 'chat' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <MessageSquare className="w-4 h-4" /> Secure Chat Consultation
          </button>
          <button
            onClick={() => setActiveTab('video')}
            className={`pb-3 text-xs font-bold px-4 border-b-2 transition flex items-center gap-1.5 ${
              activeTab === 'video' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Video className="w-4 h-4" /> Video Call (Placeholder)
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 overflow-y-auto space-y-4">
          {activeTab === 'chat' ? (
            <div className="flex flex-col h-full space-y-4 justify-between">
              <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
                {messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl max-w-md text-xs space-y-1 ${
                      m.sender === 'Rajesh Kumar'
                        ? 'ml-auto bg-cyan-500/20 border border-cyan-500/30 text-cyan-200'
                        : 'mr-auto bg-navy-800 border border-white/10 text-slate-200'
                    }`}
                  >
                    <div className="flex justify-between font-bold text-[11px] text-slate-400">
                      <span>{m.sender}</span>
                      <span>{m.time}</span>
                    </div>
                    <p className="text-white">{m.text}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 pt-2 border-t border-white/10">
                <input
                  type="text"
                  value={inputMsg}
                  onChange={(e) => setInputMsg(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type secure medical inquiry to Dr. Anita Sharma..."
                  className="flex-1 p-2.5 bg-navy-950 border border-white/10 rounded-xl text-xs text-white"
                />
                <button
                  onClick={handleSendMessage}
                  className="px-4 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-navy-950 font-bold text-xs rounded-xl flex items-center gap-1"
                >
                  <Send className="w-4 h-4" /> Send
                </button>
              </div>
            </div>
          ) : (
            <div className="p-8 border border-cyan-500/30 rounded-2xl bg-navy-950 text-center space-y-4">
              <Video className="w-12 h-12 text-cyan-400 mx-auto animate-pulse" />
              <div>
                <h3 className="font-bold text-white text-base">WebRTC Video Consultation Interface</h3>
                <p className="text-xs text-slate-400 mt-1">
                  [Prototype / Demonstration] Real-time audio/video streaming via WebRTC is demonstrated as an architectural placeholder.
                </p>
              </div>
              <button
                onClick={() => alert('Launching WebRTC encrypted video stream call with Dr. Anita Sharma...')}
                className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-navy-950 font-bold text-xs rounded-xl inline-flex items-center gap-2"
              >
                <Phone className="w-4 h-4" /> Start Demo Call
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
