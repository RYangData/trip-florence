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
    src: "/boarding/richard-fr1413.png",
    ref: "••••••",
  },
  {
    who: "Tessie",
    seat: "•••",
    priority: false,
    src: "/boarding/tessie-fr1413.png",
    ref: "••••••",
  },
  {
    who: "Peter",
    seat: "•••",
    priority: true,
    src: "/boarding/peter-fr1413.png",
    ref: "••••••",
  },
  {
    who: "Hope",
    seat: "•••",
    priority: false,
    src: "/boarding/hope-fr1413.png",
    ref: "••••••",
  },
];
