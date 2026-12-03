import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { createEvent } from '../api';

const emptyForm = {
  title: '',
  club: '',
  category: 'Tech',
  date: '',
  seats: ''
};

export default function CreateEvent() {
  const [form, setForm] = useState(emptyForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (fieldErrors[name]) {
      setFieldErrors({ ...fieldErrors, [name]: '' });
    }
  }

  function validateFields() {
    const errors = {};
    if (!form.title.trim()) errors.title = 'Title is required';
    if (!form.club.trim()) errors.club = 'Club is required';
    if (!form.date) errors.date = 'Date is required';
    if (!form.seats || Number(form.seats) <= 0 || !Number.isInteger(Number(form.seats))) {
      errors.seats = 'Seats must be a whole number greater than 0';
    }
    return errors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errors = validateFields();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setError('');
      return;
    }

    try {
      setSaving(true);
      setError('');
      setFieldErrors({});

      await createEvent({
        ...form,
        seats: Number(form.seats),
        registered: 0
      });

      navigate('/');
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <main className="container">
      <h1>Create Event</h1>

      <form className="form" onSubmit={handleSubmit}>
        <label>
          Title
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
          />
          {fieldErrors.title && <span role="alert" className="error">{fieldErrors.title}</span>}
        </label>

        <label>
          Club
          <input
            name="club"
            value={form.club}
            onChange={handleChange}
          />
          {fieldErrors.club && <span role="alert" className="error">{fieldErrors.club}</span>}
        </label>

        <label>
          Category
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option>Tech</option>
            <option>Cultural</option>
            <option>Sports</option>
          </select>
        </label>

        <label>
          Date
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
          />
          {fieldErrors.date && <span role="alert" className="error">{fieldErrors.date}</span>}
        </label>

        <label>
          Seats
          <input
            type="number"
            name="seats"
            min="1"
            value={form.seats}
            onChange={handleChange}
          />
          {fieldErrors.seats && <span role="alert" className="error">{fieldErrors.seats}</span>}
        </label>

        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}

        <button type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Create event'}
        </button>
      </form>
    </main>
  );
}
