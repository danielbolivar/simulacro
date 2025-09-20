
'use client';
import { useEffect, useState } from 'react';
import type { Author } from '../../types/author';


export default function AuthorsPage() {

  const [authors, setAuthors] = useState<Author[]>([]);
  const [editingId, setEditingId] = useState<number|null>(null);
  const [editData, setEditData] = useState<Partial<Author>>({});

  const getAuthors = async () => {
    const res = await fetch('/api/authors');
    if (res.ok) {
      const data = await res.json();
      setAuthors(data);
      localStorage.setItem('authors', JSON.stringify(data));
    }
  }

  useEffect(() => {
    const storaged = localStorage.getItem('authors');
    if (storaged) {
      try {
        const parsed = JSON.parse(storaged);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setAuthors(parsed);
          return;
        }
      } catch {}
    }
    getAuthors();
  }, []);

  useEffect(() => {
    localStorage.setItem('authors', JSON.stringify(authors));
  }, [authors]);

  const handleEdit = (author: Author) => {
    setEditingId(author.id);
    setEditData({ ...author });
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEditData(prev => ({ ...prev, [name]: value }));
  };

  const handleEditSave = () => {
    if (!editingId) return;
    const updatedAuthors = authors.map(a => a.id === editingId ? { ...a, ...editData } : a);
    setAuthors(updatedAuthors);
    localStorage.setItem('authors', JSON.stringify(updatedAuthors));
    setEditingId(null);
    setEditData({});
  };

  const handleEditCancel = () => {
    setEditingId(null);
    setEditData({});
  };

  const handleDelete = (id: number) => {
    const updated = authors.filter(a => a.id !== id);
    setAuthors(updated);
    localStorage.setItem('authors', JSON.stringify(updated));
  };

  return (
    <div>
      <h1>Authors</h1>
      <ul>
        {authors.map((author) => (
          <li key={author.id} style={{ marginBottom: 32 }}>
            {editingId === author.id ? (
              <div style={{ border: '1px solid #ccc', padding: 12, borderRadius: 8 }}>
                <input
                  name="name"
                  value={editData.name || ''}
                  onChange={handleEditChange}
                  placeholder="Name"
                  style={{ display: 'block', marginBottom: 8 }}
                />
                <input
                  name="email"
                  value={editData.email || ''}
                  onChange={handleEditChange}
                  placeholder="Email"
                  style={{ display: 'block', marginBottom: 8 }}
                />
                <textarea
                  name="bio"
                  value={editData.bio || ''}
                  onChange={handleEditChange}
                  placeholder="Bio"
                  style={{ display: 'block', marginBottom: 8 }}
                />
                <input
                  name="birthdate"
                  value={editData.birthdate || ''}
                  onChange={handleEditChange}
                  type="date"
                  placeholder="Birthdate"
                  style={{ display: 'block', marginBottom: 8 }}
                />
                <input
                  name="nationality"
                  value={editData.nationality || ''}
                  onChange={handleEditChange}
                  placeholder="Nationality"
                  style={{ display: 'block', marginBottom: 8 }}
                />
                <label style={{ display: 'block', marginBottom: 8 }}>
                  <input
                    name="is_alive"
                    type="checkbox"
                    checked={!!editData.is_alive}
                    onChange={e => setEditData(prev => ({ ...prev, is_alive: e.target.checked }))}
                  />{' '}
                  Is Alive
                </label>
                <button onClick={handleEditSave} style={{ marginRight: 8 }}>Guardar</button>
                <button onClick={handleEditCancel} type="button">Cancelar</button>
              </div>
            ) : (
              <>
                <h2>{author.name}</h2>
                <p><b>Email:</b> {author.email}</p>
                <p><b>Bio:</b> {author.bio}</p>
                <p><b>Birthdate:</b> {author.birthdate}</p>
                <p><b>Nationality:</b> {author.nationality}</p>
                <p><b>Vive:</b> {author.is_alive ? 'Sí' : 'No'}</p>
                <div>
                  <b>Books:</b>
                  <ul>
                    {author.books.map((book, idx) => (
                      <li key={idx}>{book}</li>
                    ))}
                  </ul>
                </div>
                <button onClick={() => handleEdit(author)} style={{ marginRight: 8 }}>Editar</button>
                <button onClick={() => handleDelete(author.id)} style={{ color: 'red', marginTop: 8 }}>Eliminar</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
