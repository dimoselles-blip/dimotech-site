/*
 * Icônes Phosphor (style « regular », trait de 1,5 px à 24 px).
 * Une seule famille sur tout le site. Pour en ajouter une :
 * https://phosphoricons.com, puis une ligne d'import ci-dessous.
 */
import arrowRight from '@phosphor-icons/core/regular/arrow-right.svg?raw';
import arrowUpRight from '@phosphor-icons/core/regular/arrow-up-right.svg?raw';
import arrowDown from '@phosphor-icons/core/regular/arrow-down.svg?raw';
import arrowUp from '@phosphor-icons/core/regular/arrow-up.svg?raw';
import arrowLeft from '@phosphor-icons/core/regular/arrow-left.svg?raw';
import whatsapp from '@phosphor-icons/core/regular/whatsapp-logo.svg?raw';
import linkedin from '@phosphor-icons/core/regular/linkedin-logo.svg?raw';
import facebook from '@phosphor-icons/core/regular/facebook-logo.svg?raw';
import tiktok from '@phosphor-icons/core/regular/tiktok-logo.svg?raw';
import instagram from '@phosphor-icons/core/regular/instagram-logo.svg?raw';
import youtube from '@phosphor-icons/core/regular/youtube-logo.svg?raw';
import xLogo from '@phosphor-icons/core/regular/x-logo.svg?raw';
import envelope from '@phosphor-icons/core/regular/envelope-simple.svg?raw';
import phone from '@phosphor-icons/core/regular/phone.svg?raw';
import mapPin from '@phosphor-icons/core/regular/map-pin.svg?raw';
import list from '@phosphor-icons/core/regular/list.svg?raw';
import x from '@phosphor-icons/core/regular/x.svg?raw';
import check from '@phosphor-icons/core/regular/check.svg?raw';
import plus from '@phosphor-icons/core/regular/plus.svg?raw';
import minus from '@phosphor-icons/core/regular/minus.svg?raw';
import calendar from '@phosphor-icons/core/regular/calendar-blank.svg?raw';
import warning from '@phosphor-icons/core/regular/warning-circle.svg?raw';
import filePdf from '@phosphor-icons/core/regular/file-pdf.svg?raw';
import caretLeft from '@phosphor-icons/core/regular/caret-left.svg?raw';
import caretRight from '@phosphor-icons/core/regular/caret-right.svg?raw';

export const ICONS = {
  'arrow-right': arrowRight,
  'arrow-up-right': arrowUpRight,
  'arrow-down': arrowDown,
  'arrow-up': arrowUp,
  'arrow-left': arrowLeft,
  whatsapp,
  linkedin,
  facebook,
  tiktok,
  instagram,
  youtube,
  x: xLogo,
  envelope,
  phone,
  'map-pin': mapPin,
  list,
  close: x,
  check,
  plus,
  minus,
  calendar,
  warning,
  'file-pdf': filePdf,
  'caret-left': caretLeft,
  'caret-right': caretRight,
} as const;

export type IconName = keyof typeof ICONS;
