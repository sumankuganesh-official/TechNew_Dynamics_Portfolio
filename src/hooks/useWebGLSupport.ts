import { useEffect, useState } from 'react';

/**
 * Checks whether WebGL is available in the current browser environment
 * so 3D scenes can gracefully fall back to a crisp CSS/SVG visual.
 */
export function useWebGLSupport(): boolean {
  const [supported, setSupported] = useState<boolean>(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl');
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
  }, []);

  return supported;
}
