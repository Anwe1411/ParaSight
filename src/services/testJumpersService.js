// src/services/testJumpersService.js
import { collection, getDocs, query } from 'firebase/firestore';
import { db } from '../firebase';

/**
 * Fetch all test jumper records.
 * Returns an array of document data objects.
 */
export const getTestJumpers = async () => {
  const q = query(collection(db, 'testJumpers'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

/**
 * Get total count of test jumpers.
 * Uses the length of the collection snapshot.
 */
export const getTotalTestJumpers = async () => {
  const q = query(collection(db, 'testJumpers'));
  const snapshot = await getDocs(q);
  return snapshot.size;
};
