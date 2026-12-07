import { CdMusic, FolderExe, Notepad2, Winhlp324001 } from '@react95/icons';
import DiscosIcon from '../../assets/images/discos-icon.png';
import PuntosIcon from '../../assets/images/puntos-icon.png';
import TimelineIcon from '../../assets/images/timeline-icon.png';
import Boom2023Window from './Boom2023';
import CreditosWindow from './Creditos';
import DiscosClaveWindow from './DiscosClave';
import FuturoDelIndieWindow from './FuturoDelIndie';
import LineaDeTiempoWindow from './LineaDeTiempo';
import OrigenesIndieWindow from './OrigenesIndie';
import PuntosDeEncuentroWindow from './PuntosDeEncuentro';

export const windows = [
  {
    id: 'PuntosDeEncuentro',
    title: 'Puntos de encuentro',
    open: false,
    active: false,
    desktopIcon: (
      <img
        src={PuntosIcon}
        alt="Puntos de encuentro"
        width={48}
        height={48}
        style={{ objectFit: 'contain', transform: 'scale(1.35)' }}
      />
    ),
    icon: <img src={PuntosIcon} alt="Puntos de encuentro" width={22} height={22} />,
    content: <PuntosDeEncuentroWindow />,
    dimensions: { height: '620px', width: '680px' },
    positioning: { top: '16px', left: '80px' },
  },
  {
    id: 'FuturoDelIndie',
    title: 'Sobre el trabajo',
    open: false,
    active: false,
    desktopIcon: <Notepad2 variant="32x32_4" width={48} height={48} />,
    icon: <Notepad2 variant="32x32_4" width={22} height={22} />,
    content: <FuturoDelIndieWindow />,
    dimensions: { height: '620px', width: '680px' },
    positioning: { top: '36px', left: '140px' },
  },
  {
    id: 'OrigenesIndie',
    title: 'Orígenes del indie',
    open: false,
    active: false,
    desktopIcon: <FolderExe variant="32x32_4" width={48} height={48} />,
    icon: <FolderExe variant="32x32_4" width={22} height={22} />,
    content: <OrigenesIndieWindow />,
    dimensions: { height: '620px', width: '680px' },
    positioning: { top: '48px', left: '180px' },
  },
  {
    id: 'Boom2023',
    title: 'Boom 2023',
    open: false,
    active: false,
    desktopIcon: <CdMusic variant="32x32_4" width={48} height={48} />,
    icon: <CdMusic variant="32x32_4" width={22} height={22} />,
    content: <Boom2023Window />,
    dimensions: { height: '620px', width: '680px' },
    positioning: { top: '64px', left: '220px' },
  },
  {
    id: 'DiscosClave',
    title: 'Discos clave',
    open: false,
    active: false,
    desktopIcon: (
      <img
        src={DiscosIcon}
        alt="Discos clave"
        width={48}
        height={48}
        style={{ objectFit: 'contain', transform: 'scale(1.35)' }}
      />
    ),
    icon: <img src={DiscosIcon} alt="Discos clave" width={22} height={22} />,
    content: <DiscosClaveWindow />,
    dimensions: { height: '620px', width: '620px' },
    positioning: { top: '28px', left: '160px' },
  },
  {
    id: 'LineaDeTiempo',
    title: 'Línea de tiempo',
    open: false,
    active: false,
    desktopIcon: (
      <img
        src={TimelineIcon}
        alt="Línea de tiempo"
        width={48}
        height={48}
        style={{ objectFit: 'contain', transform: 'scale(1.35)' }}
      />
    ),
    icon: <img src={TimelineIcon} alt="Línea de tiempo" width={22} height={22} />,
    content: <LineaDeTiempoWindow />,
    dimensions: { height: '520px', width: '620px' },
    positioning: { top: '44px', left: '200px' },
  },
  {
    id: 'Creditos',
    title: 'Créditos',
    open: false,
    active: false,
    desktopIcon: <Winhlp324001 variant="32x32_4" width={48} height={48} />,
    icon: <Winhlp324001 variant="32x32_4" width={22} height={22} />,
    content: <CreditosWindow />,
    dimensions: { height: '420px', width: '520px' },
    positioning: { top: '60px', left: '240px' },
  },
];

export default windows;
