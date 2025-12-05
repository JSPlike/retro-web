import { useState } from 'react';
import Retro3DLogo from './components/Retro3dLogo';
import RetroUI from './components/RetroUI';

function App() {
  const [fps, setFps] = useState(60);

  return (
    <div>
      <Retro3DLogo />
      <RetroUI fps={fps} setFps={setFps} />
    </div>
  );
}

export default App;