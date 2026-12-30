'use client';
import { useState } from 'react';
import { TextField } from '../components/ui/TextField';
import { Button } from '../components/ui/Button';
import styles from './contact.module.css';

export function ContactForm() {
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState('');
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next = {};
    for (const field of ['name', 'email', 'message']) if (!String(data.get(field)).trim()) next[field] = 'This field is required';
    if (!next.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.get('email')).trim())) next.email = 'Please use a valid email address';
    setErrors(next);
    setNotice(Object.keys(next).length ? '' : 'This form is a frontend demonstration and is not connected to a message service.');
  }
  return <form noValidate onSubmit={submit} className={styles.form}>
    <TextField label="Name" name="name" autoComplete="name" placeholder="Jane Appleseed" error={errors.name} />
    <TextField label="Email Address" name="email" type="email" autoComplete="email" placeholder="email@example.com" error={errors.email} />
    <TextField label="Message" name="message" multiline placeholder="How can I help?" error={errors.message} />
    <Button type="submit" variant="primary">Send Message</Button>
    {notice && <p role="status">{notice}</p>}
  </form>;
}
