import { db } from '../firebase';
import {
  collection,
  getDocs,
  getDoc,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit
} from 'firebase/firestore';
import { normalizeJumpRecord } from '../utils/normalization';

const collectionName = 'jumpRecords';

export const jumpRecordService = {
  // Get all records, optionally filtered by systemType
  getAll: async (systemType) => {
    try {
      // Fetch all records from Firestore
      const snapshot = await getDocs(collection(db, collectionName));
      let records = snapshot.docs.map(docSnap => normalizeJumpRecord({ ...docSnap.data(), id: docSnap.id }));
      // Apply optional filter
      if (systemType) {
        records = records.filter(r => r.systemType === systemType);
      }
      // Sort by slNo ascending (oldest first)
      records.sort((a, b) => (a.slNo || 0) - (b.slNo || 0));
      // Return all records (add pagination later if needed)
      return records;
    } catch (error) {
      console.error('Error fetching jump records:', error);
      return [];
    }
  },

  getById: async (id) => {
    try {
      const ref = doc(db, collectionName, id);
      const snapshot = await getDoc(ref);
      return snapshot.exists() ? normalizeJumpRecord({ ...snapshot.data(), id: snapshot.id }) : null;
    } catch (error) {
      console.error(`Error fetching record ${id}:`, error);
      return null;
    }
  },

  create: async (data) => {
    try {
      // Determine next slNo by scanning existing records
      const snapshot = await getDocs(collection(db, collectionName));
      let nextSlNo = 1;
      if (!snapshot.empty) {
        const slNos = snapshot.docs.map(docSnap => docSnap.data().slNo || 0);
        const maxSlNo = Math.max(...slNos);
        nextSlNo = Number(maxSlNo) + 1;
      }

      const newId = `JR-${String(nextSlNo).padStart(3, '0')}`;
      const newRecord = {
        ...data,
        id: newId,
        slNo: nextSlNo,
        jumpCount: Number(data.jumpCount || 0),
        dropAltitude: Number(data.dropAltitude || 0),
        deploymentAltitude: Number(data.deploymentAltitude || 0),
        speed: Number(data.speed || 0)
      };

      await setDoc(doc(db, collectionName, newId), newRecord);
      return newRecord;
    } catch (error) {
      console.error('Error creating jump record:', error);
      return null;
    }
  },

  update: async (id, data) => {
    try {
      const ref = doc(db, collectionName, id);
      const updatedData = {
        ...data,
        slNo: Number(data.slNo),
        jumpCount: Number(data.jumpCount || 0),
        dropAltitude: Number(data.dropAltitude || 0),
        deploymentAltitude: Number(data.deploymentAltitude || 0),
        speed: Number(data.speed || 0)
      };
      await updateDoc(ref, updatedData);
      return await jumpRecordService.getById(id);
    } catch (error) {
      console.error(`Error updating record ${id}:`, error);
      return null;
    }
  },

  delete: async (id) => {
    try {
      await deleteDoc(doc(db, collectionName, id));
      return true;
    } catch (error) {
      console.error(`Error deleting record ${id}:`, error);
      return false;
    }
  }
};
