'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function SupportForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    category: '',
    priority: 'medium',
    message: '',
    attachments: null as File[] | null
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const categories = [
    { value: 'technical', label: 'תמיכה טכנית' },
    { value: 'billing', label: 'חיוב ותשלומים' },
    { value: 'feature', label: 'בקשת תכונה חדשה' },
    { value: 'bug', label: 'דיווח על באג' },
    { value: 'account', label: 'ניהול חשבון' },
    { value: 'other', label: 'אחר' }
  ];

  const priorities = [
    { value: 'low', label: 'נמוכה', color: 'text-green-600' },
    { value: 'medium', label: 'בינונית', color: 'text-yellow-600' },
    { value: 'high', label: 'גבוהה', color: 'text-orange-600' },
    { value: 'urgent', label: 'דחופה', color: 'text-red-600' }
  ];

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.name.trim()) {
      newErrors.name = 'שם מלא נדרש';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'כתובת אימייל נדרשת';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'כתובת אימייל לא תקינה';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'נושא נדרש';
    }

    if (!formData.category) {
      newErrors.category = 'קטגוריה נדרשת';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'הודעה נדרשת';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'ההודעה צריכה להכיל לפחות 10 תווים';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Create FormData for Formspree
      const submitData = new FormData();
      submitData.append('name', formData.name);
      submitData.append('email', formData.email);
      submitData.append('subject', formData.subject);
      submitData.append('category', formData.category);
      submitData.append('priority', formData.priority);
      submitData.append('message', formData.message);
      
      // Add attachments if any
      if (formData.attachments) {
        formData.attachments.forEach((file, index) => {
          submitData.append(`attachment_${index}`, file);
        });
      }

      const response = await fetch('https://formspree.io/f/xnndqnog', {
        method: 'POST',
        body: submitData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setIsSubmitting(false);
        setSubmitted(true);
      } else {
        throw new Error('Failed to submit form');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setIsSubmitting(false);
      // You might want to show an error message to the user here
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : null;
    setFormData(prev => ({ ...prev, attachments: files }));
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 flex items-center justify-center p-6">
        <div className="apple-card p-12 max-w-lg w-full text-center slide-up">
          <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-8 border border-green-200">
            <svg className="w-10 h-10 text-system-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-title-1 text-gray-900 mb-6">הטופס נשלח בהצלחה!</h2>
          <p className="text-body text-gray-600 mb-8 leading-relaxed">תודה על פנייתך. נחזור אליך תוך 24 שעות בכתובת האימייל שציינת.</p>
          <div className="space-y-5">
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  name: '',
                  email: '',
                  subject: '',
                  category: '',
                  priority: 'medium',
                  message: '',
                  attachments: null
                });
              }}
              className="apple-button-primary w-full justify-center"
            >
              שלח טופס נוסף
            </button>
            
            <Link
              href="/"
              className="block w-full text-center px-8 py-4 border-2 border-gray-200 rounded-2xl text-gray-700 font-semibold hover:bg-gray-50 hover:border-gray-300 hover:shadow-lg transition-all duration-300 ease-in-out glass-effect"
            >
              <span className="text-headline">חזרה לדף הבית</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Navigation */}
      <nav className="glass-effect border-b border-gray-200/50 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-4 hover:opacity-80 transition-all duration-300">
              <Image
                src="/evently_logo.jpg"
                alt="Evently Logo"
                width={48}
                height={48}
                className="rounded-2xl shadow-lg"
              />
              <span className="text-title-3 text-gray-900">Evently</span>
            </Link>
            
            <div className="flex items-center gap-8">
              <Link
                href="/"
                className="text-gray-600 hover:text-gray-900 transition-colors text-body"
              >
                דף הבית
              </Link>
              <div className="w-px h-6 bg-gray-300"></div>
              <span className="text-system-blue text-headline">מרכז תמיכה</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-16 slide-up">
          <div className="flex items-center justify-center mb-8">
            <Image
              src="/evently_logo.jpg"
              alt="Evently Logo"
              width={100}
              height={100}
              className="rounded-3xl shadow-2xl"
            />
          </div>
          <h1 className="text-display text-gray-900 mb-6">מרכז תמיכה</h1>
          <p className="text-title-2 text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
            אנחנו כאן לעזור לך. שלח לנו הודעה ונחזור אליך בהקדם האפשרי
          </p>
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-full px-6 py-3 border border-green-100">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-system-green text-callout font-semibold">זמן תגובה ממוצע: 2-4 שעות</span>
          </div>
        </div>

        {/* Support Form */}
        <div className="max-w-5xl mx-auto">
          <div className="apple-card overflow-hidden">
            <div className="p-10 sm:p-16">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label text-headline">
                      שם מלא *
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className={`form-input ${errors.name ? 'border-red-500' : ''}`}
                      placeholder="הכנס את שמך המלא"
                    />
                    {errors.name && <p className="form-error">{errors.name}</p>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label text-headline">
                      כתובת אימייל *
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={`form-input ${errors.email ? 'border-red-500' : ''}`}
                      placeholder="הכנס את כתובת האימייל שלך"
                    />
                    {errors.email && <p className="form-error">{errors.email}</p>}
                  </div>
                </div>

                {/* Subject */}
                <div className="form-group">
                  <label htmlFor="subject" className="form-label text-headline">
                    נושא *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => handleInputChange('subject', e.target.value)}
                    className={`form-input ${errors.subject ? 'border-red-500' : ''}`}
                    placeholder="תאר בקצרה את הנושא"
                  />
                  {errors.subject && <p className="form-error">{errors.subject}</p>}
                </div>

                {/* Category and Priority */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="form-group">
                    <label htmlFor="category" className="form-label text-headline">
                      קטגוריה *
                    </label>
                    <select
                      id="category"
                      value={formData.category}
                      onChange={(e) => handleInputChange('category', e.target.value)}
                      className={`form-select ${errors.category ? 'border-red-500' : ''}`}
                    >
                      <option value="">בחר קטגוריה</option>
                      {categories.map((cat) => (
                        <option key={cat.value} value={cat.value}>
                          {cat.label}
                        </option>
                      ))}
                    </select>
                    {errors.category && <p className="form-error">{errors.category}</p>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="priority" className="form-label text-headline">
                      עדיפות
                    </label>
                    <select
                      id="priority"
                      value={formData.priority}
                      onChange={(e) => handleInputChange('priority', e.target.value)}
                      className="form-select"
                    >
                      {priorities.map((priority) => (
                        <option key={priority.value} value={priority.value}>
                          {priority.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="form-group">
                  <label htmlFor="message" className="form-label text-headline">
                    הודעה *
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    className={`form-textarea ${errors.message ? 'border-red-500' : ''}`}
                    placeholder="תאר את הבעיה או השאלה שלך בפירוט..."
                  />
                  {errors.message && <p className="form-error">{errors.message}</p>}
                  <p className="text-footnote text-gray-500 mt-3">
                    {formData.message.length}/1000 תווים
                  </p>
                </div>

                {/* File Upload */}
                <div className="form-group">
                  <label htmlFor="attachments" className="form-label text-headline">
                    קבצים מצורפים
                  </label>
                  <div className="file-upload-area">
                    <input
                      type="file"
                      id="attachments"
                      multiple
                      onChange={handleFileChange}
                      className="hidden"
                      accept=".jpg,.jpeg,.png,.pdf,.doc,.docx,.txt"
                    />
                    <label htmlFor="attachments" className="file-upload-label">
                      <svg className="w-8 h-8 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                      <span className="text-body text-gray-600">לחץ להעלאת קבצים</span>
                      <span className="text-footnote text-gray-500 block mt-2">
                        PNG, JPG, PDF עד 10MB
                      </span>
                    </label>
                  </div>
                  {formData.attachments && (
                    <div className="mt-4">
                      <p className="text-callout text-gray-600">קבצים נבחרו:</p>
                      <ul className="list-disc list-inside text-footnote text-gray-500">
                        {formData.attachments.map((file, index) => (
                          <li key={index}>{file.name}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-8">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="apple-button-primary w-full sm:w-auto justify-center min-w-48"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        שולח...
                      </span>
                    ) : (
                      'שלח טופס'
                    )}
                  </button>
                </div>

                {/* Help Text */}
                <div className="text-center pt-8 border-t border-gray-100/50">
                  <p className="text-callout text-gray-500">
                    זקוק לעזרה דחופה? צור קשר ב-
                    <a href="mailto:support@evently.app" className="text-system-blue hover:opacity-80 font-medium transition-opacity">
                      support@evently.app
                    </a>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
