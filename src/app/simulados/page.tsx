"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, addDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";

export interface Question {
  id: string;
  question: string;
  correctAnswer: number;
  options: string[];
  youtubeUrl?: string;
}

export default function Quiz() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);

  const router = useRouter();
  const { user } = useAuth();

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "questions"));
        const data: Question[] = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...(doc.data() as Omit<Question, "id">),
        }));
        setQuestions(data);
      } catch (error) {
        console.error("Erro ao carregar perguntas:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-700 font-medium">Carregando perguntas...</p>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">⚠️</span>
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            Nenhuma pergunta disponível
          </h2>
          <p className="text-gray-600 mb-6">
            No momento não há perguntas cadastradas no sistema.
          </p>
          <button
            onClick={() => router.push("/")}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
          >
            Voltar ao início
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const handleAnswer = (index: number) => {
    setSelected(index);
    setAnswered(true);
    if (index === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = async () => {
    setAnswered(false);
    setSelected(null);

    if (currentIndex + 1 === questions.length) {
      try {
        await addDoc(collection(db, "results"), {
          uid: user?.uid || null,
          email: user?.email || "Anônimo",
          score,
          total: questions.length,
          createdAt: new Date(),
        });
      } catch (error) {
        console.error("Erro ao salvar resultado:", error);
      }
      router.push("/ranking");
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6">
            <div className="flex justify-between items-center mb-4">
              <h1 className="text-xl font-bold">PrepMaster Quiz</h1>
              <div className="text-sm font-medium">
                Pergunta {currentIndex + 1} de {questions.length}
              </div>
            </div>

            <div className="w-full bg-blue-800 bg-opacity-40 rounded-full h-2.5">
              <div
                className="bg-white h-2.5 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          <div className="p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 leading-tight">
              {currentQuestion.question}
            </h2>

            <div className="space-y-3 mb-8">
              {currentQuestion.options.map((option: string, index: number) => {
                const isCorrect = index === currentQuestion.correctAnswer;
                const isSelected = index === selected;

                let optionStyle =
                  "w-full text-left p-4 rounded-xl border transition-all duration-300 ";

                if (answered) {
                  if (isCorrect) {
                    optionStyle +=
                      "bg-green-100 border-green-500 text-green-800 ";
                  } else if (isSelected) {
                    optionStyle += "bg-red-100 border-red-500 text-red-800 ";
                  } else {
                    optionStyle += "bg-gray-100 border-gray-300 text-gray-600 ";
                  }
                } else {
                  optionStyle +=
                    "bg-white border-gray-300 text-gray-800 hover:bg-blue-50 hover:border-blue-400 ";
                }

                // Adicionar ícones baseados no estado
                if (answered && isCorrect) {
                  optionStyle += "flex items-center justify-between ";
                } else if (answered && isSelected) {
                  optionStyle += "flex items-center justify-between ";
                }

                return (
                  <button
                    key={index}
                    className={optionStyle}
                    onClick={() => !answered && handleAnswer(index)}
                    disabled={answered}
                  >
                    <span>{option}</span>
                    {answered && isCorrect && (
                      <span className="text-green-600 font-bold">✓</span>
                    )}
                    {answered && isSelected && !isCorrect && (
                      <span className="text-red-600 font-bold">✗</span>
                    )}
                  </button>
                );
              })}
            </div>

            {answered && (
              <div className="flex justify-between items-center">
                <div className="font-semibold text-gray-700">
                  Pontuação: <span className="text-blue-600">{score}</span> /{" "}
                  {questions.length}
                </div>

                <button
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-xl hover:from-blue-700 hover:to-indigo-800 transition-all shadow-md hover:shadow-lg font-medium"
                  onClick={handleNext}
                >
                  {currentIndex + 1 === questions.length
                    ? "Finalizar Simulado"
                    : "Próxima Pergunta"}
                </button>
              </div>
            )}

            {answered && currentQuestion.youtubeUrl && (
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <span className="bg-blue-100 text-blue-600 p-2 rounded-lg mr-2">
                    💡
                  </span>
                  Explicação em vídeo
                </h3>
                <div className="aspect-video bg-gray-900 rounded-xl overflow-hidden shadow-md">
                  <iframe
                    className="w-full h-full"
                    src={currentQuestion.youtubeUrl.replace(
                      "watch?v=",
                      "embed/"
                    )}
                    title="Explicação em vídeo"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
