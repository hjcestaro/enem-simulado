import { db } from "./firebase";
import { collection, getDocs } from "firebase/firestore";

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  youtubeUrl?: string;
}

export const getQuestions = async (): Promise<Question[]> => {
  const querySnapshot = await getDocs(collection(db, "questions"));
  return querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Question[];
};
