import { collection, query, where, getDocs, orderBy, Timestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Course } from '../types';

const COURSES_COLLECTION = 'courses';

export const getUserCourses = async (userId: string): Promise<Course[]> => {
  try {
    const q = query(
      collection(db, COURSES_COLLECTION),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Course));
  } catch (error) {
    console.error("Error fetching courses:", error);
    // Return empty array on error (e.g., if indexes are building or permission issues)
    return [];
  }
};