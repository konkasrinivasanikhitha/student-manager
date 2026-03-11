import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import StudentManager from "./components/StudentManager";

function App() {
  return (
    <div>
      <h1>Student Manager</h1>
      <StudentManager />
    </div>
  );
}

export default App;