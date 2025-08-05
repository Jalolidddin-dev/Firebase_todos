import { useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
} from 'firebase/firestore';
import db from './Firebase/Fire-config.js';

function App() {
  const [inputValue, setInputValue] = useState('');
  const [data, setData] = useState([]);

  const createNewTask = async () => {
    await addDoc(collection(db, 'todos'), {
      task: inputValue,
    });
    setInputValue('');
    window.location.reload();
  };

  useEffect(() => {
    const fetchData = async () => {
      const querySnapshot = await getDocs(collection(db, 'todos'));
      const fetchedData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setData(fetchedData);
    };

    fetchData();
  }, []);

  // Delete doc
  const handleDeleteDocument = async (documentId) => {
    try {
      await deleteDoc(doc(db, 'todos', documentId));
      window.location.reload();
    } catch (error) {
      console.error('Error removing document: ', error);
    }
  };

  return (
    <div>
      <div className='flex gap-4 mt-12 ml-12'>
        <input
          className='outline-0 border-1 p-2'
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          type='text'
          placeholder='Enter task'
        />
        <button
          className='bg-green-500 w-24 h-12 rounded-xl'
          onClick={createNewTask}
        >
          Create
        </button>
      </div>

      {data.map((item) => (
        <div key={item.id} className='text-red-800 mt-4 text-2xl font-bold'>
          {item.task}{' '}
          <button
            className='bg-red-500 text-white text-sm p-2'
            onClick={() => handleDeleteDocument(item.id)}
          >
            delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
