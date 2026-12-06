export type LotteryGame = { id: string; name: string; launchId: string; image: string };

const imageBase = "/assets/casino/lottery";

export const lotteryGames: readonly LotteryGame[] = [
  { id: "mines", name: "Mines", launchId: "70011", image: `${imageBase}/mines.webp` },
  { id: "limbo", name: "Limbo", launchId: "70004", image: `${imageBase}/limbo.webp` },
  { id: "tower-legends", name: "Tower Legends", launchId: "70013", image: `${imageBase}/tower-legends.webp` },
  { id: "slot-games", name: "Slot Games", launchId: "70005", image: `${imageBase}/slot-games.webp` },
  { id: "classic-dice", name: "Classic Dice", launchId: "70009", image: `${imageBase}/classic-dice.webp` },
  { id: "aviator", name: "Aviator", launchId: "677222", image: `${imageBase}/aviator.webp` },
  { id: "blastoff", name: "Blastoff", launchId: "677223", image: `${imageBase}/blastoff.webp` },
  { id: "crash", name: "Crash", launchId: "70010", image: `${imageBase}/crash.webp` },
  { id: "coin-toss", name: "Coin Toss", launchId: "70003", image: `${imageBase}/coin-toss.webp` },
  { id: "spin-wheel", name: "Spin Wheel", launchId: "70001", image: `${imageBase}/spin-wheel.webp` },
  { id: "rock-paper-scissor", name: "Rock Paper Scissor", launchId: "70006", image: `${imageBase}/rock-paper-scissor.webp` },
  { id: "cricket", name: "Cricket", launchId: "70008", image: `${imageBase}/cricket.webp` },
  { id: "double", name: "Double", launchId: "70007", image: `${imageBase}/double.webp` },
];
