// Mutable store updated by ScrollTrigger and pointer listeners, read in R3F useFrame.
// Zero React re-renders per frame.
export const scrollState = {
  /** Continuous section progress in [0, 6] across the 7 portfolio sections */
  sectionProgress: 0,
  /** Normalized overall page scroll [0, 1] */
  pageProgress: 0,
  /** Active project index [0, 2] within the Projects section */
  projectFocus: 0,
  /** Normalized pointer coordinates [-1, 1] */
  pointerX: 0,
  pointerY: 0,
  /** Whether the document tab is currently visible */
  isTabVisible: true,
}
