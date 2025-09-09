"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";

interface Result {
  email: string;
  score: number;
  total: number;
  createdAt: Date;
}

export default function RankingPage() {
  const [results, setResults] = useState<Result[]>([]);

  useEffect(() => {
    const fetchResults = async () => {
      const q = query(
        collection(db, "results"),
        orderBy("score", "desc"),
        limit(10)
      );
      const querySnapshot = await getDocs(q);

      const data: Result[] = querySnapshot.docs.map((doc) => {
        const raw = doc.data();
        return {
          email: raw.email ?? "Anônimo",
          score: raw.score ?? 0,
          total: raw.total ?? 0,

          createdAt: raw.createdAt?.toDate
            ? raw.createdAt.toDate()
            : new Date(),
        };
      });

      setResults(data);
    };

    fetchResults();
  }, []);

  const maskEmail = (email: string) => {
    return email.split("@")[0];
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl shadow-lg mb-5">
              <span className="text-4xl">🏆</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Ranking</h1>
            <p className="text-gray-600">Top 10 melhores pontuações</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
            {results.length === 0 ? (
              <div className="text-center py-10 px-6">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">😴</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Ninguém jogou ainda
                </h3>
                <p className="text-gray-600">
                  Seja o primeiro a aparecer no ranking!
                </p>
              </div>
            ) : (
              <ol className="divide-y divide-gray-100">
                {results.map((res, index) => (
                  <li
                    key={index}
                    className="p-4 flex justify-between items-center transition-colors hover:bg-gray-50"
                  >
                    <div className="flex items-center">
                      <div
                        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mr-4 font-bold ${
                          index === 0
                            ? "bg-yellow-100 text-yellow-700"
                            : index === 1
                            ? "bg-gray-200 text-gray-700"
                            : index === 2
                            ? "bg-amber-100 text-amber-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {index + 1}º
                      </div>
                      <span className="text-gray-800">
                        {maskEmail(res.email)}
                      </span>
                    </div>
                    <span className="font-bold text-blue-600">
                      {res.score}
                      <span className="text-gray-400">/{res.total}</span>
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </div>

          <div className="text-center">
            <Link
              href="/"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-xl hover:from-blue-700 hover:to-indigo-800 transition-all shadow-md hover:shadow-lg font-medium"
            >
              ← Voltar à Home
            </Link>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
