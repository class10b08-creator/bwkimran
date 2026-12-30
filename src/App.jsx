import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-50 px-4 text-center text-slate-900">
      <h1 className="text-4xl font-bold">React + Vite + Tailwind CSS</h1>
      <p className="text-slate-600">
        src/App.jsx 파일을 수정하면 화면에 바로 반영됩니다. 
        김금란이 만든 앱~
      </p>
            <p className="text-slate-600">
          배화여자대학교
      </p>
            <p className="text-slate-600">
          이진선 왔다감.
      </p>
      
      <button
        type="button"
        onClick={() => setCount((c) => c + 1)}
        className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
      >
        클릭 횟수: {count}
      </button>
    </main>
  )
}

export default App
