import ProtectedRoute from "@/components/ProtectedRoute";

export default function Home() {
  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-lg mb-4">
              <span className="text-3xl">📚</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
              PrepMaster
            </h1>
          </div>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="md:flex">
              <div className="md:w-2/3 p-8 md:p-12">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                  Prepare-se para o sucesso
                </h2>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Teste seus conhecimentos com nossos simulados inteligentes,
                  receba feedback detalhado e acompanhe seu progresso em tempo
                  real. A maneira mais eficaz de se preparar.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <a
                    href="/simulados"
                    className="flex-1 px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-xl hover:from-blue-700 hover:to-indigo-800 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 font-medium"
                  >
                    <span>▶</span> Iniciar Simulado
                  </a>

                  <a
                    href="/ranking"
                    className="flex-1 px-6 py-4 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-300 shadow-sm hover:shadow-md flex items-center justify-center gap-2 font-medium"
                  >
                    <span>🏆</span> Ver Ranking
                  </a>
                </div>
              </div>

              <div className="md:w-1/3 bg-gradient-to-b from-blue-100 to-indigo-200 p-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-white rounded-2xl shadow-md flex items-center justify-center mx-auto mb-4">
                    <span className="text-4xl">🎯</span>
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">
                    Alta performance
                  </h3>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12 text-sm text-gray-500">
            <p>
              Junte-se a mais de xxx estudantes que já melhoraram seus
              resultados
            </p>
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}
