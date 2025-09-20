'use client';

import React from 'react';
import { useForm } from 'react-hook-form';

import { useRouter } from 'next/navigation';


type FormData = {
  name: string;
  email: string;
  bio: string;
  birthdate: string;
  is_alive: boolean;
  nationality: string;
  books: string;
};


export default function AuthorForm() {
  const { register, handleSubmit, reset } = useForm<FormData>();
  const router = useRouter();

  const onSubmit = (data: FormData) => {
    const newAuthor = {
      id: Date.now(),
      name: data.name,
      email: data.email,
      bio: data.bio,
      birthdate: data.birthdate,
      is_alive: data.is_alive,
      nationality: data.nationality,
      books: data.books.split(',').map(b => b.trim()).filter(Boolean)
    };
    const stored = localStorage.getItem('authors');
    const authors = stored ? JSON.parse(stored) : [];
    authors.push(newAuthor);
    localStorage.setItem('authors', JSON.stringify(authors));
    reset();
    router.push('/authors');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4 w-full'>
      <input {...register('name', { required: true })} placeholder='Name' />
      <input {...register('email', { required: true })} placeholder='Email' />
      <textarea {...register('bio', { required: true })} placeholder='Bio' />
      <input {...register('birthdate', { required: true })} type='date' placeholder='Birthdate' />
      <input {...register('nationality', { required: true })} placeholder='Nationality' />
      <label className='flex items-center gap-2'>
        <input {...register('is_alive')} type='checkbox' /> Is Alive
      </label>
      <input {...register('books')} placeholder='Books (comma separated)' />
      <button type='submit' className='btn btn-primary mt-2'>Create Author</button>
    </form>
  );
}
