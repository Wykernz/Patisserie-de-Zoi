import { useState } from 'react';
import { Button } from '../../../components/ui/Button.jsx';
import { Input } from '../../../components/ui/Input.jsx';

export function CustomerForm({ onSubmit, onCancel, isSubmitting }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setFormError('');

    if (!name.trim()) {
      setFormError('Customer name is required.');
      return;
    }

    onSubmit({
      name: name.trim(),
      phone: phone.trim() || null,
      email: email.trim() || null,
      address: address.trim() || null,
      notes: notes.trim() || null,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {formError && (
        <div className="rounded-lg bg-red-50 p-3 text-xs font-medium text-red-700">
          {formError}
        </div>
      )}

      <Input
        label="Customer Name"
        placeholder="e.g., Tita Sarah"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Input
          label="Phone Number (Optional)"
          placeholder="0917-555-0101"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <Input
          label="Email (Optional)"
          type="email"
          placeholder="customer@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <Input
        label="Delivery Address (Optional)"
        placeholder="Barangay, City"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <Input
        label="Preferences / Notes (Optional)"
        placeholder="e.g., Less sweet, prefers afternoon pickup"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Save Customer'}
        </Button>
      </div>
    </form>
  );
}