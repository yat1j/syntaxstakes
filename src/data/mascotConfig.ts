import { EraId, InteractionCategory, VioletExpression } from '../types/domain';

export const VIOLET_IDENTITY = {
  name: 'Violet Jester',
  shortName: 'Violet',
  title: 'House Jester & Floor Commentator',
  rewardTitle: 'Employee of the Month · CEO of The House',
  bio: 'THE HOUSE’s purple-and-gold jester host. Runs the velvet rope, judges your form inputs, and holds the line against The Boss.',
};

export function getVioletAsset(expression: VioletExpression, era: EraId): string {
  if (era === '1999' && expression === 'HAPPY') {
    return '/assets/characters/pomni-pixel.jpg';
  }
  const cyber = era === '2077';
  switch (expression) {
    case 'HAPPY':
    case 'CONFIDENT':
      return cyber ? '/assets/characters/pomni-cyber-happy.jpg' : '/assets/characters/pomni-happy.jpg';
    case 'BORED':
    case 'NEUTRAL':
      return cyber ? '/assets/characters/pomni-cyber-bored.jpg' : '/assets/characters/pomni-bored.jpg';
    case 'MISSED YOU':
    case 'NERVOUS':
    case 'PANICKING':
    case 'SCARED':
    case 'SAD':
      return cyber
        ? '/assets/characters/pomni-cyber-missed-you.jpg'
        : '/assets/characters/pomni-missed-you.jpg';
    case 'ANNOYED':
    case 'SECURITY':
      return cyber
        ? '/assets/characters/pomni-cyber-annoyed.jpg'
        : '/assets/characters/pomni-annoyed.jpg';
    case 'SMUG':
      return '/assets/characters/pomni-smug.jpg';
  }
}

export const INTERACTION_DIALOGUE: Record<InteractionCategory, string[]> = {
  click: [
    'Place your bets! Bold click—let’s see if your virtual chips back it up.',
    'Another move on the floor! Keep your eyes on the crimson wheel.',
    'The House notes your confidence. Don’t blink before settlement.',
  ],
  scrollBottom: [
    'All the way to the cellar? No free chips under the rug, friend.',
    'You hit rock bottom—of the page, anyway. Nice footer disclaimer, right?',
    'Floor inspected! Everything down here is strictly play-money.',
  ],
  typing: [
    'Typing with purpose! Make sure your handle has festival flair.',
    'Those keystrokes sound suspiciously like a leaderboard takeover plan.',
    'Careful now—every alias gets etched into THE HOUSE ledger.',
  ],
  imageHover: [
    'Admiring the jester craftsmanship? Purple and gold never go out of style.',
    'Looking closely at the table? The felt never lies, darling.',
    'Yes, the brass detailing is immaculate. No, staring won’t tilt the odds.',
  ],
  copy: [
    'Ctrl+C noted! Sadly, virtual chips cannot be copy-pasted.',
    'Borrowing our prose? At least credit your favorite violet jester.',
    'Clipboard busy—plotting a victory speech already?',
  ],
  doubleClick: [
    'Double-click? Impatience gets expensive fast at Velvet 21.',
    'Twice for luck? One clean tap is plenty around this table.',
    'Steady! Double-tapping won’t spin the roulette wheel twice.',
  ],
  resize: [
    'Rearranging the casino walls? Our layout holds steady at any width.',
    'Shifting viewports mid-hand? THE HOUSE stays sharp on mobile too.',
    'Window resized—my jester bells adjusted automatically.',
  ],
};

export const RUNAWAY_COMMENTS = {
  escapes: [
    'Whoa—too fast! Catch the velvet rope if you can!',
    'Missed! A proper high-roller approaches with poise.',
    'Three paces back—earn your way through THE HOUSE doors!',
  ],
  giveUp: 'Fine. You win! Step inside before my bells fall off.',
  buttonGiveUpLabel: 'Fine. You win. Enter →',
};

export const AMBIENT_MOOD_DIALOGUE: Record<
  'HAPPY' | 'BORED' | 'MISSED YOU' | 'ANNOYED',
  { label: string; lines: string[]; description: string }
> = {
  HAPPY: {
    label: 'HAPPY',
    description: 'Default ambient mood — bright, playful, ready to deal.',
    lines: [
      'Welcome to THE HOUSE! Virtual chips are stacked and crisp.',
      'Place your bets! Every table runs honest play-money odds.',
      'Good energy in the room tonight. Pick your favorite era or table.',
    ],
  },
  BORED: {
    label: 'BORED',
    description: 'Triggered after 15 seconds of inactivity.',
    lines: [
      'Fifteen seconds of silence? Even The Boss blinks faster than that.',
      'Hello? Did your cursor fall asleep on the felt? Come play a spin!',
      'I’ve counted all 37 roulette pockets twice waiting for you.',
    ],
  },
  'MISSED YOU': {
    label: 'MISSED YOU',
    description: 'Triggered when returning from another browser tab.',
    lines: [
      'You came back! Were you peeking at The Boss’s spreadsheets?',
      'Welcome back! No, your chips didn’t magically multiply while away.',
      'Thought I lost you to another tab. Glad you’re back at THE HOUSE!',
    ],
  },
  ANNOYED: {
    label: 'ANNOYED',
    description: 'Triggered after chasing the Runaway Button.',
    lines: [
      'You chased that button all across the hero! Happy now?',
      'My jester hat is crooked from dodging your mouse. Just go play!',
      'Persistent, aren’t you? Fine—keep your hands on the chips.',
    ],
  },
};

