// Confirmed outbound passes, separate from the older editorial chapter model.
export interface BoardingPass {
  who: string;
  seat: string;
  priority: boolean;
  src: string;
  ref: string;
}

export const boardingPasses: BoardingPass[] = [
  {
    who: "Richard",
    seat: "•••",
    priority: true,
    src: "/boarding/pass-1.png",
    ref: "••••••",
  },
  {
    who: "Tessie",
    seat: "•••",
    priority: false,
    src: "/boarding/pass-2.png",
    ref: "••••••",
  },
  {
    who: "Peter",
    seat: "•••",
    priority: true,
    src: "/boarding/pass-3.png",
    ref: "••••••",
  },
  {
    who: "Hope",
    seat: "•••",
    priority: false,
    src: "/boarding/pass-4.png",
    ref: "••••••",
  },
];
