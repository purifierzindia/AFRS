import React, { useState } from 'react';
import { Button } from './Button';
import { ContactFormData } from '../types';
import { useContent } from '../context/ContentContext';

interface LeadFormProps {
  defaultService?: string;
}

export const LeadForm: React.FC<LeadFormProps> = ({ defaultService }) => {
  const { content } = useContent();
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    area: '',
    serviceNeeded: defaultService || `RO Service @ ₹${content.servicePrice}`,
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
          subject: `New Lead (${defaultService ? 'Sales Page' : 'Service Page'}): ${formData.name} - ${formData.serviceNeeded}`
        }),
      });

      const result = await response.json();

      if (result.success) {
        alert("Thank you! Your booking request has been received. We will call you within 15 minutes.");
        setFormData({
            name: '',
            phone: '',
            area: '',
            serviceNeeded: defaultService || `RO Service @ ₹${content.servicePrice}`,
            roBrand: ''
        });
      } else {
        alert(`Something went wrong. Please call us directly at ${content.phone}.`);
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
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-xl p-6 md:p-8">
      <h3 className="text-2xl font-bold text-gray-900 mb-2">Get A Free Quote</h3>
      <p className="text-gray-600 mb-6">Fast Service. Genuine Parts.</p>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
          <input
            type="text"
            name="name"
            required
            className="w-full rounded-md border-gray-300 border p-2.5 focus:ring-brand-500 focus:border-brand-500 bg-gray-50 text-gray-900"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
          <input
            type="tel"
            name="phone"
            required
            className="w-full rounded-md border-gray-300 border p-2.5 focus:ring-brand-500 focus:border-brand-500 bg-gray-50 text-gray-900"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <div>
           <label className="block text-sm font-medium text-gray-700 mb-1">Area / Location</label>
          <input
            type="text"
            name="area"
            placeholder="e.g. Dwarka, Noida"
            required
            className="w-full rounded-md border-gray-300 border p-2.5 focus:ring-brand-500 focus:border-brand-500 bg-gray-50 text-gray-900"
            value={formData.area}
            onChange={handleChange}
          />
        </div>

        <div>
           <label className="block text-sm font-medium text-gray-700 mb-1">Service Type</label>
          <select
            name="serviceNeeded"
            className="w-full rounded-md border-gray-300 border p-2.5 focus:ring-brand-500 focus:border-brand-500 bg-gray-50 text-gray-900"
            value={formData.serviceNeeded}
            onChange={handleChange}
          >
            <option value={`RO Service @ ₹${content.servicePrice}`}>RO Repair Visit (₹{content.servicePrice})</option>
            <option value={`New Copper RO @ ₹${content.newROPrice}`}>Buy Copper RO (₹{content.newROPrice})</option>
            <option value="Installation">Installation</option>
            <option value="AMC Plan">AMC Enquiry</option>
          </select>
        </div>

        <Button type="submit" fullWidth className="text-lg font-bold py-3 mt-2 shadow-md hover:shadow-lg transform transition-all" disabled={isSubmitting}>
          {isSubmitting ? 'Booking...' : 'Book Now'}
        </Button>
      </div>
    </form>
  );
};