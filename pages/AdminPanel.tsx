import React, { useState } from 'react';
import { useContent, SiteContent } from '../context/ContentContext';
import { Button } from '../components/Button';
import { Lock, Save, RotateCcw, LayoutDashboard, LogOut, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AdminPanel: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  
  // Simple auth check
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // We verify against hardcoded password here for UI access
    // The real security check happens on the server (save_content.php)
    if (password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      alert('Invalid password');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
          <div className="flex justify-center mb-6">
            <div className="bg-brand-100 p-3 rounded-full text-brand-600">
              <Lock size={32} />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">Admin Login</h2>
          <p className="text-center text-gray-500 mb-6">Enter password to manage site content</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-md p-2.5 focus:ring-2 focus:ring-brand-500 outline-none"
                placeholder="Enter admin password"
              />
            </div>
            <Button fullWidth type="submit">Login</Button>
            <div className="text-center mt-4">
                <span className="text-xs text-gray-400">Hint: admin123</span>
            </div>
            <div className="text-center pt-2">
                <Link to="/" className="text-sm text-brand-600 hover:underline">Back to Website</Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Pass the authenticated password to the dashboard so it can send it to the server
  return <Dashboard password={password} onLogout={() => setIsAuthenticated(false)} />;
};

const Dashboard: React.FC<{ password: string, onLogout: () => void }> = ({ password, onLogout }) => {
  const { content, saveContent, resetContent, isLoading } = useContent();
  const [formData, setFormData] = useState<SiteContent>(content);
  const [isSaving, setIsSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{type: 'success' | 'error', text: string} | null>(null);

  // Update local state when context loads
  React.useEffect(() => {
    setFormData(content);
  }, [content]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setStatusMsg(null);
  };

  const handleSave = async () => {
    setIsSaving(true);
    setStatusMsg(null);
    
    const result = await saveContent(formData, password);
    
    setIsSaving(false);
    if (result.success) {
        setStatusMsg({ type: 'success', text: result.message });
        setTimeout(() => setStatusMsg(null), 3000);
    } else {
        setStatusMsg({ type: 'error', text: result.message });
    }
  };

  const handleReset = () => {
    if (confirm('This will reset the form to defaults, but you still need to click Save to apply it. Continue?')) {
        resetContent();
        // We do not save automatically to give user a chance to review
        setStatusMsg({ type: 'success', text: "Reset to defaults. Click Save to apply."});
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-2">
              <LayoutDashboard className="text-brand-600" />
              <span className="font-bold text-xl text-gray-900">Admin Panel</span>
            </div>
            <div className="flex items-center gap-4">
               <Link to="/" className="text-sm text-gray-600 hover:text-brand-600" target="_blank">View Live Site</Link>
               <button onClick={onLogout} className="text-gray-500 hover:text-red-600">
                 <LogOut size={20} />
               </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {isLoading && (
            <div className="bg-blue-50 text-blue-800 p-4 rounded-lg mb-6 flex items-center gap-2">
                <Loader2 className="animate-spin" size={20} /> Loading current data...
            </div>
        )}

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
            <h3 className="text-lg font-bold text-gray-900">General Settings</h3>
            {statusMsg && (
                <span className={`text-sm font-medium flex items-center gap-1 ${statusMsg.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                    {statusMsg.type === 'success' && <CheckIcon/>} 
                    {statusMsg.text}
                </span>
            )}
          </div>
          
          <div className="p-6 space-y-6">
            {/* Contact Info */}
            <div>
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 border-b pb-2">Contact Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number (Display)</label>
                        <input 
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-md p-2 focus:ring-brand-500 focus:border-brand-500"
                        />
                         <p className="text-xs text-gray-500 mt-1">Shown in header, footer, and buttons.</p>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Number</label>
                        <input 
                            name="whatsapp"
                            value={formData.whatsapp}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-md p-2 focus:ring-brand-500 focus:border-brand-500"
                        />
                        <p className="text-xs text-gray-500 mt-1">Format: 919999999999 (No spaces or +)</p>
                    </div>
                     <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                        <input 
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-md p-2 focus:ring-brand-500 focus:border-brand-500"
                        />
                    </div>
                </div>
            </div>

            {/* Pricing */}
            <div>
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 border-b pb-2 pt-4">Service & Pricing</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Service Visit Charge (₹)</label>
                        <input 
                            name="servicePrice"
                            value={formData.servicePrice}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-md p-2 focus:ring-brand-500 focus:border-brand-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">New RO Offer Price (₹)</label>
                        <input 
                            name="newROPrice"
                            value={formData.newROPrice}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-md p-2 focus:ring-brand-500 focus:border-brand-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">New RO Original MRP (₹)</label>
                        <input 
                            name="newROMrp"
                            value={formData.newROMrp}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-md p-2 focus:ring-brand-500 focus:border-brand-500"
                        />
                    </div>
                </div>
            </div>

            <div className="pt-6 border-t border-gray-200 flex gap-4">
                <Button onClick={handleSave} disabled={isSaving} className="flex items-center gap-2">
                    {isSaving ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />} 
                    {isSaving ? 'Saving...' : 'Save Changes'}
                </Button>
                <Button variant="outline" onClick={handleReset} className="flex items-center gap-2">
                    <RotateCcw size={18} /> Reset to Default
                </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const CheckIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
);