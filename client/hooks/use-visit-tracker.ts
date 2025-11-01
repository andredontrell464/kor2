import { useEffect } from 'react';
import { useDeviceType } from './use-device-type';

export function useVisitTracker(path = window.location.pathname) {
  const deviceType = useDeviceType();

  useEffect(() => {
    const trackVisit = async () => {
      console.log('🔍 Starting visit tracking...');
      try {
        const visitorData = {
          path,
          deviceType,
          screen: {
            width: window.innerWidth,
            height: window.innerHeight
          },
          referrer: document.referrer || null,
          language: navigator.language,
          timestamp: Date.now()
        };

        console.log('📦 Prepared visit data:', JSON.stringify(visitorData, null, 2));
        console.log('🌐 Sending to endpoint: /api/visit');

        // Send visit data to API
        const response = await fetch('/api/visit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(visitorData)
        });

        const result = await response.text();
        console.log('✨ Response status:', response.status);
        console.log('📄 Response body:', result);

        if (!response.ok) {
          throw new Error(`Server responded with ${response.status}: ${result}`);
        }
      } catch (err) {
        // Silently fail to not impact user experience
        console.warn('Failed to track visit:', err);
      }
    };

    trackVisit();
  }, [path, deviceType]);
}