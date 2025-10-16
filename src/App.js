import React, { useState, useEffect, useRef } from 'react';
import './App.css';

// 🎵 Funciones de sonido MEJORADAS (más compatibles)
const playNormalStartSound = () => {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    if (audioContext.state === 'suspended') {
      audioContext.resume();
    }
    
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.3);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
  } catch (error) {
    console.log('Error con sonido normal:', error);
  }
};

const playNormalCompleteSound = () => {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    if (audioContext.state === 'suspended') {
      audioContext.resume();
    }
    
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 600;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  } catch (error) {
    console.log('Error con sonido de completado:', error);
  }
};

const playBinauralStartSound = () => {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    if (audioContext.state === 'suspended') {
      audioContext.resume();
    }
    
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 180;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.08, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 2);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 2);
  } catch (error) {
    console.log('Error con sonido binaural:', error);
  }
};

const playBinauralCompleteSound = () => {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    if (audioContext.state === 'suspended') {
      audioContext.resume();
    }
    
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
    oscillator.frequency.setValueAtTime(600, audioContext.currentTime + 0.1);
    
    oscillator.type = 'sine';
    gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.8);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.8);
  } catch (error) {
    console.log('Error con sonido binaural completado:', error);
  }
};

// 🎵 Sonido ambiental
let ambientSound = null;

const playAmbientSound = () => {
  if (ambientSound) return ambientSound;
  
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    if (audioContext.state === 'suspended') {
      audioContext.resume();
    }
    
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 120;
    oscillator.type = 'sine';
    gainNode.gain.setValueAtTime(0.02, audioContext.currentTime);
    
    oscillator.start();
    
    ambientSound = { oscillator, gainNode, audioContext };
    return ambientSound;
  } catch (error) {
    console.log('Error con sonido ambiental:', error);
    return null;
  }
};

const stopAmbientSound = () => {
  if (ambientSound) {
    ambientSound.oscillator.stop();
    ambientSound = null;
  }
};

// 🔔 Funciones de notificaciones
const showNotification = (currentMode) => {
  if ('Notification' in window && Notification.permission === 'granted') {
    const title = currentMode === 'work' ? '🎉 ¡Descanso!' : '⏰ ¡Volver al trabajo!';
    const body = currentMode === 'work' 
      ? 'Tu sesión de estudio ha terminado. Tómate 5 minutos de descanso.'
      : 'El descanso ha terminado. ¡Hora de ser productivo de nuevo!';
    
    new Notification(title, { body });
  }
};

const requestNotificationPermission = () => {
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission().then(permission => {
      if (permission === 'granted') {
        console.log('✅ Permiso de notificaciones concedido');
      }
    });
  }
};

// 📊 Funciones de estadísticas
const loadStatistics = () => {
  try {
    const saved = localStorage.getItem('pomodoroStatistics');
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.log('Error loading statistics:', error);
  }
  
  return {
    totalSessions: 0,
    totalMinutes: 0,
    sessionsByDay: {},
    bestDay: { date: '', sessions: 0 },
    currentStreak: 0,
    lastSessionDate: null
  };
};

const saveStatistics = (stats) => {
  try {
    localStorage.setItem('pomodoroStatistics', JSON.stringify(stats));
  } catch (error) {
    console.log('Error saving statistics:', error);
  }
};

const updateStatistics = (prevStats, sessionDuration) => {
  const today = new Date().toDateString();
  const updatedStats = { ...prevStats };
  
  updatedStats.totalSessions += 1;
  updatedStats.totalMinutes += sessionDuration;
  
  if (!updatedStats.sessionsByDay[today]) {
    updatedStats.sessionsByDay[today] = 0;
  }
  updatedStats.sessionsByDay[today] += 1;
  
  if (updatedStats.sessionsByDay[today] > updatedStats.bestDay.sessions) {
    updatedStats.bestDay = { date: today, sessions: updatedStats.sessionsByDay[today] };
  }
  
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toDateString();
  
  if (updatedStats.lastSessionDate === yesterdayStr || 
      updatedStats.lastSessionDate === today) {
    updatedStats.currentStreak += 1;
  } else {
    updatedStats.currentStreak = 1;
  }
  
  updatedStats.lastSessionDate = today;
  
  return updatedStats;
};

// 🆕 Componente de Manzana Oscilante
const OscillatingApple = ({ isActive, mode }) => {
  const appleRef = useRef(null);
  
  useEffect(() => {
    const apple = appleRef.current;
    if (!apple) return;

    if (isActive) {
      apple.style.animation = 'bounce 2s infinite';
    } else {
      apple.style.animation = 'none';
    }
  }, [isActive]);

  return (
    <div 
      ref={appleRef}
      className={`oscillating-apple ${mode} ${isActive ? 'active' : ''}`}
      title={isActive ? 'Trabajando...' : 'En pausa'}
    >
      {mode === 'work' ? '🍎' : '🍏'}
    </div>
  );
};

// 🆕 Componente de Estadísticas
const StatisticsPanel = ({ stats, onClose }) => {
  const totalHours = (stats.totalMinutes / 60).toFixed(1);
  const averagePerSession = stats.totalSessions > 0 
    ? (stats.totalMinutes / stats.totalSessions).toFixed(0)
    : 0;

  return (
    <div className="stats-overlay">
      <div className="stats-panel">
        <div className="stats-header">
          <h2>📊 Tus Estadísticas</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-value">{stats.totalSessions}</div>
            <div className="stat-label">Sesiones Totales</div>
          </div>
          
          <div className="stat-item">
            <div className="stat-value">{totalHours}h</div>
            <div className="stat-label">Tiempo Total</div>
          </div>
          
          <div className="stat-item">
            <div className="stat-value">{stats.currentStreak}</div>
            <div className="stat-label">Racha Actual</div>
          </div>
          
          <div className="stat-item">
            <div className="stat-value">{stats.bestDay.sessions}</div>
            <div className="stat-label">Mejor Día</div>
          </div>
          
          <div className="stat-item">
            <div className="stat-value">{averagePerSession}m</div>
            <div className="stat-label">Promedio/Sesión</div>
          </div>
        </div>
        
        <div className="stats-summary">
          <h3>Resumen de Productividad</h3>
          <p>
            {stats.totalMinutes > 60 
              ? `¡Increíble! Has dedicado ${totalHours} horas a tu crecimiento.`
              : '¡Sigue así! Cada sesión cuenta hacia tus metas.'
            }
          </p>
        </div>
      </div>
    </div>
  );
};

// 🆕 Componente del Menú de Sonidos
const SoundSettingsMenu = ({ settings, onSettingsChange, onClose }) => {
  const handleSoundTypeChange = (type) => {
    onSettingsChange({
      ...settings,
      type: type
    });
  };

  const handleToggle = (setting) => {
    onSettingsChange({
      ...settings,
      [setting]: !settings[setting]
    });
  };

  return (
    <div className="sound-menu-overlay">
      <div className="sound-menu-panel">
        <div className="sound-menu-header">
          <h2>🎵 Configuración de Sonidos</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="sound-option">
          <div className="sound-option-info">
            <h3>Sonidos Activados</h3>
            <p>Reproducir sonidos al iniciar y completar sesiones</p>
          </div>
          <label className="switch">
            <input 
              type="checkbox" 
              checked={settings.enabled}
              onChange={() => handleToggle('enabled')}
            />
            <span className="slider"></span>
          </label>
        </div>

        <div className="sound-option">
          <div className="sound-option-info">
            <h3>Tipo de Sonido</h3>
            <p>Elige entre sonidos normales o frecuencias binaurales</p>
          </div>
          <div className="sound-type-buttons">
            <button 
              className={`type-btn ${settings.type === 'normal' ? 'active' : ''}`}
              onClick={() => handleSoundTypeChange('normal')}
            >
              🎵 Normal
            </button>
            <button 
              className={`type-btn ${settings.type === 'binaural' ? 'active' : ''}`}
              onClick={() => handleSoundTypeChange('binaural')}
            >
              🌊 Binaural
            </button>
          </div>
        </div>

        <div className="sound-option">
          <div className="sound-option-info">
            <h3>Sonido Ambiental</h3>
            <p>Fondo sutil durante las sesiones de trabajo (solo binaural)</p>
          </div>
          <label className="switch">
            <input 
              type="checkbox" 
              checked={settings.ambient}
              onChange={() => handleToggle('ambient')}
              disabled={settings.type !== 'binaural'}
            />
            <span className={`slider ${settings.type !== 'binaural' ? 'disabled' : ''}`}></span>
          </label>
        </div>

        <div className="sound-description">
          {settings.type === 'binaural' ? (
            <div className="binaural-info">
              <h4>🌊 Sonidos Binaurales</h4>
              <p>Frecuencias que pueden ayudar a:</p>
              <ul>
                <li>• Mejorar la concentración (14Hz)</li>
                <li>• Reducir la ansiedad</li>
                <li>• Incrementar el enfoque</li>
              </ul>
              <p className="note">🎧 Usa auriculares para mejor efecto</p>
            </div>
          ) : (
            <div className="normal-info">
              <h4>🎵 Sonidos Normales</h4>
              <p>Sonidos simples y familiares para:</p>
              <ul>
                <li>• Indicar inicio y fin de sesiones</li>
                <li>• Experiencia tradicional Pomodoro</li>
                <li>• Uso sin auriculares</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// 🆕 Componente de Activación de Audio
const AudioEnableButton = ({ onEnable }) => (
  <div className="audio-enable-overlay">
    <div className="audio-enable-panel">
      <h3>🎵 Activar Sonidos</h3>
      <p>Los navegadores requieren interacción del usuario para reproducir sonidos.</p>
      <p>Haz clic en el botón below para activar los sonidos de la app.</p>
      <button className="enable-audio-btn" onClick={onEnable}>
        🔊 Activar Sonidos
      </button>
    </div>
  </div>
);

function App() {
  // Estados para el temporizador
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState('work');
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  
  // 🆕 Estados para estadísticas y sonidos
  const [statistics, setStatistics] = useState(loadStatistics);
  const [showStats, setShowStats] = useState(false);
  const [soundSettings, setSoundSettings] = useState({
    enabled: true,
    type: 'normal',
    ambient: false
  });
  const [showSoundMenu, setShowSoundMenu] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [compactMode, setCompactMode] = useState(false);

  // 🔔 Solicitar permiso para notificaciones al inicio
  useEffect(() => {
    requestNotificationPermission();
  }, []);

  // Temporizador principal
  useEffect(() => {
    let interval = null;

    if (isActive) {
      interval = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            handleTimerComplete();
          } else {
            setMinutes(minutes - 1);
            setSeconds(59);
          }
        } else {
          setSeconds(seconds - 1);
        }
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive, minutes, seconds, mode]);

  const handleTimerComplete = () => {
    // 🎵 Reproducir sonido según configuración
    if (soundSettings.enabled && audioEnabled) {
      if (soundSettings.type === 'binaural') {
        playBinauralCompleteSound();
        stopAmbientSound();
      } else {
        playNormalCompleteSound();
      }
    }
    
    showNotification(mode);
    
    if (mode === 'work') {
      // Guardar estadísticas
      const sessionDuration = 25;
      const updatedStats = updateStatistics(statistics, sessionDuration);
      setStatistics(updatedStats);
      saveStatistics(updatedStats);
      
      setMode('break');
      setMinutes(5);
      setSessionsCompleted(sessionsCompleted + 1);
    } else {
      setMode('work');
      setMinutes(25);
    }
    setSeconds(0);
    setIsActive(false);
  };

  const toggleTimer = () => {
    if (!isActive) {
      // 🎵 Reproducir sonido según configuración
      if (soundSettings.enabled && audioEnabled) {
        if (soundSettings.type === 'binaural') {
          playBinauralStartSound();
          if (soundSettings.ambient && mode === 'work') {
            playAmbientSound();
          }
        } else {
          playNormalStartSound();
        }
      }
    } else {
      if (soundSettings.type === 'binaural' && soundSettings.ambient) {
        stopAmbientSound();
      }
    }
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setMinutes(mode === 'work' ? 25 : 5);
    setSeconds(0);
    if (soundSettings.type === 'binaural' && soundSettings.ambient) {
      stopAmbientSound();
    }
  };

  const formatTime = () => {
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className={`App ${compactMode ? 'compact-mode' : ''}`}>
      {/* 🆕 Mostrar botón de activación de audio si no está activado */}
      {!audioEnabled && (
        <AudioEnableButton onEnable={() => setAudioEnabled(true)} />
      )}
      
      <div className="container">
        <header className="app-header">
          <h1>🍅 Pomodoro Timer</h1>
          <p>Mantén el enfoque, incrementa tu productividad</p>
          
          {/* 🆕 Botón de modo compacto */}
          <button 
            className="compact-toggle"
            onClick={() => setCompactMode(!compactMode)}
            title={compactMode ? 'Modo normal' : 'Modo compacto'}
          >
            {compactMode ? '📱' : '💻'}
          </button>
        </header>

        <div className="timer-card">
          <div className={`timer-display ${mode}`}>
            {/* 🆕 Manzana oscilante */}
            <OscillatingApple isActive={isActive} mode={mode} />
            
            <div className="time">{formatTime()}</div>
            <div className="mode">
              {mode === 'work' ? '⏰ Tiempo de Estudio' : '☕ Descanso'}
            </div>
          </div>

          <div className="timer-controls">
            <button 
              className={`btn ${isActive ? 'pause' : 'start'}`}
              onClick={toggleTimer}
            >
              {isActive ? '⏸️ Pausar' : '▶️ Comenzar'}
            </button>
            <button className="btn reset" onClick={resetTimer}>
              🔄 Reiniciar
            </button>
          </div>

          {!compactMode && (
            <div className="session-info">
              <p>Sesiones completadas: <strong>{sessionsCompleted}</strong></p>
              
              <div className="notification-status">
                {Notification.permission === 'granted' ? (
                  <span className="status-enabled">🔔 Notificaciones activas</span>
                ) : (
                  <span className="status-disabled">🔕 Notificaciones desactivadas</span>
                )}
              </div>

              <div className="config-buttons">
                <button 
                  className="sound-config-btn"
                  onClick={() => setShowSoundMenu(true)}
                >
                  🎵 Sonido: {soundSettings.enabled ? 'ON' : 'OFF'}
                  {soundSettings.enabled && ` (${soundSettings.type === 'binaural' ? 'Binaural' : 'Normal'})`}
                </button>
                
                <button className="stats-btn" onClick={() => setShowStats(true)}>
                  📊 Ver Estadísticas
                </button>
              </div>

              <div className="profile-buttons">
                <button className="profile-btn" onClick={() => {setMinutes(25); setSeconds(0); setIsActive(false); stopAmbientSound();}}>
                  Standard (25/5)
                </button>
                <button className="profile-btn" onClick={() => {setMinutes(50); setSeconds(0); setIsActive(false); stopAmbientSound();}}>
                  Intensivo (50/10)
                </button>
                <button className="profile-btn" onClick={() => {setMinutes(15); setSeconds(0); setIsActive(false); stopAmbientSound();}}>
                  Cortos (15/3)
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Menú de configuración de sonidos */}
      {showSoundMenu && (
        <SoundSettingsMenu 
          settings={soundSettings}
          onSettingsChange={setSoundSettings}
          onClose={() => setShowSoundMenu(false)}
        />
      )}

      {/* Panel de estadísticas */}
      {showStats && (
        <StatisticsPanel 
          stats={statistics} 
          onClose={() => setShowStats(false)} 
        />
      )}
    </div>
  );
}

export default App;