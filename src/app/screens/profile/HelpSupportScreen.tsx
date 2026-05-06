import { useNavigate } from 'react-router';
import { ArrowLeft, MessageCircle, Mail, Phone, FileText } from 'lucide-react';

export default function HelpSupportScreen() {
  const navigate = useNavigate();

  const helpOptions = [
    { icon: MessageCircle, label: 'Live Chat', description: 'Chat with our support team' },
    { icon: Mail, label: 'Email Support', description: 'support@foodapp.com' },
    { icon: Phone, label: 'Call Us', description: '+1 (800) 123-4567' },
    { icon: FileText, label: 'FAQs', description: 'Find answers to common questions' },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-bold">Help & Support</h1>
      </div>
      <div className="px-6 py-6 space-y-3">
        {helpOptions.map((option) => {
          const Icon = option.icon;
          return (
            <div key={option.label} className="bg-white rounded-2xl shadow-md p-5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{option.label}</h3>
                  <p className="text-sm text-gray-600">{option.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
