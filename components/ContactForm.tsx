import React, { useState } from 'react';
import { Button } from './Button';
import { ContactFormData } from '../types';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    area: '',
    serviceNeeded: 'RO Service @ ₹199',
    roBrand: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "c7bda570-d2df-47ab-a062-dfa7f3cc0465",
          ...formData,
          subject: `New Inquiry (Main Site): ${formData.name} - ${formData.serviceNeeded}`
        }),
      });

      const result = await response.json();

      if (result.success) {
        alert("Thank you! Your request has been received. We will contact you shortly.");
        setFormData({
            name: '',
            phone: '',
            area: '',
            serviceNeeded: 'RO Service @ ₹199',
            roBrand: ''
        });
      } else {
        alert("Something went wrong. Please call us directly at 72890 38008.");
      }
    } catch (error) {
      console.error(error);
      alert("Error submitting form. Please call us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg shadow-md border border-gray-100">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Request Service / Callback</h3>
      
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
        <input
          type="text"
          name="name"
          id="name"
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm border p-2"
          value={formData.name}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
        <input
          type="tel"
          name="phone"
          id="phone"
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm border p-2"
          value={formData.phone}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor="area" className="block text-sm font-medium text-gray-700">Area / Location</label>
        <input
          type="text"
          name="area"
          id="area"
          placeholder="e.g. Noida Sector 18"
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm border p-2"
          value={formData.area}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor="roBrand" className="block text-sm font-medium text-gray-700">RO Brand (Optional)</label>
        <input
          type="text"
          name="roBrand"
          id="roBrand"
          placeholder="e.g. Kent, Aquaguard"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm border p-2"
          value={formData.roBrand}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor="serviceNeeded" className="block text-sm font-medium text-gray-700">Service Needed</label>
        <select
          name="serviceNeeded"
          id="serviceNeeded"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm border p-2"
          value={formData.serviceNeeded}
          onChange={handleChange}
        >
          <option value="RO Service @ ₹199">RO Service @ ₹199</option>
          <option value="New Copper RO @ ₹3699">New Copper RO @ ₹3699</option>
          <option value="RO Repair">RO Repair</option>
          <option value="Installation">Installation / Uninstallation</option>
          <option value="AMC Plan">AMC Plan</option>
        </select>
      </div>

      <Button type="submit" fullWidth disabled={isSubmitting}>
        {isSubmitting ? 'Sending...' : 'Submit Request'}
      </Button>
      <p className="text-xs text-gray-500 text-center mt-2">
        We will contact you shortly to confirm.
      </p>
    </form>
  );
};