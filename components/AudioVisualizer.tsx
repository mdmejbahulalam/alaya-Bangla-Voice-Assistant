
import React, { useRef, useEffect } from 'react';

interface AudioVisualizerProps {
  analyzer: AnalyserNode | null;
  isSpeaking: boolean;
  isConnected: boolean;
}

const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ analyzer, isSpeaking, isConnected }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number>(0);

  const draw = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    
    ctx.clearRect(0, 0, width, height);

    if (!isConnected || !analyzer) {
       // Draw a simple flat line when idle
       ctx.strokeStyle = 'rgba(214, 173, 96, 0.1)';
       ctx.lineWidth = 2;
       ctx.beginPath();
       ctx.moveTo(0, height / 2);
       ctx.lineTo(width, height / 2);
       ctx.stroke();
       return;
    }

    const bufferLength = analyzer.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    analyzer.getByteFrequencyData(dataArray);

    const barWidth = (width / bufferLength) * 2;
    let x = 0;

    for (let i = 0; i < bufferLength; i++) {
      const barHeight = (dataArray[i] / 255) * height;
      
      const gradient = ctx.createLinearGradient(0, height / 2 + barHeight / 2, 0, height / 2 - barHeight / 2);
      gradient.addColorStop(0, 'rgba(214, 173, 96, 0.2)');
      gradient.addColorStop(0.5, '#d6ad60');
      gradient.addColorStop(1, 'rgba(178, 34, 34, 0.5)');

      ctx.fillStyle = gradient;
      
      // Center the bars vertically
      const y = (height / 2) - (barHeight / 2);
      
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth - 1, barHeight, 1);
      ctx.fill();

      x += barWidth;
    }

    requestRef.current = requestAnimationFrame(draw);
  };

  useEffect(() => {
    draw();
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [analyzer, isSpeaking, isConnected]);

  return (
    <canvas 
      ref={canvasRef} 
      width={600} 
      height={40} 
      className="w-full h-full opacity-60"
    />
  );
};

export default AudioVisualizer;
