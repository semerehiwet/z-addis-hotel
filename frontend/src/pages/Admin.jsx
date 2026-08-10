import React, { useState, useEffect } from 'react';
import { db, auth } from '../firebase';
import { collection, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';

const Admin = () => {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) fetchAll();
    });
    return () => unsubscribe();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const bSnap = await getDocs(collection(db, "bookings"));
      setBookings(bSnap.docs.map(d => ({ id: d.id, ...d.data() })));
      
      const rSnap = await getDocs(collection(db, "reviews"));
      setReviews(rSnap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try { await signInWithEmailAndPassword(auth, email, password); } 
    catch { alert('Login Failed!'); }
  };

  const handleDelete = async (coll, id) => {
    if(window.confirm('ማጥፋት ይፈልጋሉ?')){
      await deleteDoc(doc(db, coll, id));
      fetchAll();
    }
  };

  if (!user) {
    return (
      <div style={{ padding: '50px', textAlign: 'center' }}>
        <h2>Admin Login</h2>
        <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
        <button onClick={handleLogin}>Login</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Dashboard</h1>
      <button onClick={() => signOut(auth)}>Logout</button>
      
      <h2>Bookings</h2>
      {bookings.map(b => (
        <div key={b.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
          <p>{b.name} - {b.room}</p>
          <button onClick={() => handleDelete('bookings', b.id)}>Delete</button>
        </div>
      ))}

      <h2>Reviews</h2>
      {reviews.map(r => (
        <div key={r.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
          <p>{r.name} - {r.text}</p>
          <button onClick={() => handleDelete('reviews', r.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default Admin;
