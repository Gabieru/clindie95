import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { node } from 'prop-types';

const AudioContext = createContext(null);

export const AudioProvider = ({ children }) => {
  const audioRef = useRef(null);
  const requestIdRef = useRef(0);
  const abortRef = useRef(null);
  const volumeRef = useRef(0.35);

  const [currentArtist, setCurrentArtist] = useState(null);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [trackInfo, setTrackInfo] = useState(null);
  const [progress, setProgress] = useState(0);
  const [volume, setVolumeState] = useState(0.35);
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'playing' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const setVolume = useCallback((nextVolume) => {
    const clamped = Math.max(0, Math.min(1, Number(nextVolume)));
    volumeRef.current = clamped;
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
    }
  }, []);

  const cleanupCurrentAudio = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    if (audioRef.current) {
      const prev = audioRef.current;
      prev.ontimeupdate = null;
      prev.onended = null;
      prev.onerror = null;
      prev.pause();
      prev.src = '';
      audioRef.current = null;
    }
  }, []);

  const stopAudio = useCallback(() => {
    requestIdRef.current += 1;
    cleanupCurrentAudio();
    setStatus('idle');
    setCurrentArtist(null);
    setCurrentTrack(null);
    setTrackInfo(null);
    setProgress(0);
    setErrorMessage('');
  }, [cleanupCurrentAudio]);

  useEffect(() => {
    return () => {
      requestIdRef.current += 1;
      cleanupCurrentAudio();
    };
  }, [cleanupCurrentAudio]);

  const playArtist = useCallback(
    async (artistName, trackQuery = '') => {
      const targetKey = trackQuery ? `${artistName}::${trackQuery}` : artistName;
      if (currentArtist === targetKey && (status === 'playing' || status === 'loading')) {
        stopAudio();
        return;
      }

      const reqId = requestIdRef.current + 1;
      requestIdRef.current = reqId;
      cleanupCurrentAudio();

      const controller = new AbortController();
      abortRef.current = controller;

      setCurrentArtist(targetKey);
      setCurrentTrack(null);
      setTrackInfo(null);
      setProgress(0);
      setStatus('loading');
      setErrorMessage('');

      try {
        const searchTerm = trackQuery ? `${artistName} ${trackQuery}` : artistName;
        const query = encodeURIComponent(searchTerm);
        const res = await fetch(
          `https://itunes.apple.com/search?term=${query}&country=CL&entity=song&limit=10`,
          { signal: controller.signal }
        );
        if (!res.ok) {
          throw new Error('Error consultando iTunes');
        }
        const data = await res.json();

        if (requestIdRef.current !== reqId) return;

        const norm = (val) =>
          (val || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

        const normalizedArtist = norm(artistName);
        const normalizedTrack = norm(trackQuery);

        const match =
          (normalizedTrack &&
            data.results?.find((item) => {
              if (!item.previewUrl) return false;
              const itemArtist = norm(item.artistName);
              const itemTrack = norm(item.trackName);
              const itemAlbum = norm(item.collectionName);
              return (
                (itemArtist.includes(normalizedArtist) || normalizedArtist.includes(itemArtist)) &&
                (itemTrack.includes(normalizedTrack) || itemAlbum.includes(normalizedTrack))
              );
            })) ||
          data.results?.find((item) => {
            if (!item.previewUrl) return false;
            const itemArtist = norm(item.artistName);
            return itemArtist.includes(normalizedArtist) || normalizedArtist.includes(itemArtist);
          }) ||
          data.results?.find((item) => Boolean(item.previewUrl));

        if (!match?.previewUrl) {
          setStatus('error');
          setErrorMessage(`Sin preview disponible para ${artistName}`);
          return;
        }

        const audio = new Audio(match.previewUrl);
        audio.volume = volumeRef.current;
        audioRef.current = audio;

        audio.ontimeupdate = () => {
          if (requestIdRef.current !== reqId || !audio.duration) return;
          setProgress(Math.min(100, Math.round((audio.currentTime / audio.duration) * 100)));
        };

        audio.onended = () => {
          if (requestIdRef.current !== reqId) return;
          setStatus('idle');
          setCurrentArtist(null);
          setCurrentTrack(null);
          setTrackInfo(null);
          setProgress(0);
        };

        audio.onerror = () => {
          if (requestIdRef.current !== reqId) return;
          setStatus('error');
          setErrorMessage(`No se pudo reproducir ${artistName}`);
        };

        await audio.play();

        if (requestIdRef.current !== reqId) {
          audio.pause();
          audio.src = '';
          return;
        }

        const artworkUrl = match.artworkUrl100
          ? match.artworkUrl100.replace('100x100bb', '300x300bb')
          : null;

        setCurrentTrack(match.trackName || 'Preview 30s');
        setTrackInfo({
          trackName: match.trackName || 'Preview 30s',
          artistName: match.artistName || artistName,
          albumName: match.collectionName || '',
          artworkUrl,
          year: match.releaseDate ? match.releaseDate.slice(0, 4) : ''
        });
        setStatus('playing');
      } catch (err) {
        if (err?.name === 'AbortError' || requestIdRef.current !== reqId) return;
        setStatus('error');
        setErrorMessage(`No se pudo cargar preview de ${artistName}`);
      }
    },
    [cleanupCurrentAudio, currentArtist, status, stopAudio]
  );

  return (
    <AudioContext.Provider
      value={{
        currentArtist,
        currentTrack,
        trackInfo,
        progress,
        volume,
        status,
        errorMessage,
        playArtist,
      stopAudio,
        setVolume
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

AudioProvider.propTypes = {
  children: node.isRequired
};

export const useAudioPreview = () => {
  const ctx = useContext(AudioContext);
  if (!ctx) {
    throw new Error('useAudioPreview must be used within AudioProvider');
  }
  return ctx;
};
